"use strict";
(() => {
  // src/client/lib/dom.ts
  function need(sel, root) {
    const el = (root || document).querySelector(sel);
    if (!el) throw new Error("Missing element: " + sel);
    return el;
  }
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    const a = attrs || {};
    for (const k in a) {
      const v = a[k];
      if (k === "class") e.className = v;
      else if (typeof v === "function") e[k] = v;
      else e.setAttribute(k, v);
    }
    const add = (c) => {
      if (c == null || c === false) return;
      if (Array.isArray(c)) {
        c.forEach(add);
        return;
      }
      e.append(typeof c === "object" ? c : document.createTextNode(String(c)));
    };
    kids.forEach(add);
    return e;
  }

  // src/client/account.ts
  (function() {
    var $ = need;
    var fmt = function(d) {
      return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    };
    var mode = "in", price = 99;
    function setMode(m) {
      mode = m;
      $("#t-in").classList.toggle("on", m === "in");
      $("#t-up").classList.toggle("on", m === "up");
      $("#t-in").setAttribute("aria-selected", String(m === "in"));
      $("#t-up").setAttribute("aria-selected", String(m === "up"));
      $("#asub span").textContent = m === "in" ? "Sign in" : "Create account";
      $("#ahint").hidden = m === "in";
      $("#ap").autocomplete = m === "in" ? "current-password" : "new-password";
      $("#aerr").textContent = "";
    }
    $("#t-in").onclick = function() {
      setMode("in");
    };
    $("#t-up").onclick = function() {
      setMode("up");
    };
    $("#afg").onclick = function() {
      var e = $("#ae").value.trim();
      if (!e) {
        $("#aerr").textContent = "Enter your email first.";
        return;
      }
      LBAuth.reset(e);
      $("#aerr").textContent = "If that email has an account, a reset link is on its way.";
    };
    $("#af").addEventListener("submit", function(ev) {
      ev.preventDefault();
      var e = $("#ae").value.trim(), p = $("#ap").value, err = $("#aerr");
      err.textContent = "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) {
        err.textContent = "Enter a valid email.";
        return;
      }
      if (p.length < 8) {
        err.textContent = "Password needs at least 8 characters.";
        return;
      }
      $("#asub").disabled = true;
      (mode === "in" ? LBAuth.signIn(e, p) : LBAuth.signUp(e, p)).then(function(r) {
        $("#asub").disabled = false;
        if (r.error) {
          err.textContent = r.error;
          return;
        }
        if (r.confirm) {
          err.textContent = "Check your email and tap the link to confirm, then sign in.";
          setMode("in");
          return;
        }
        boot();
      });
    });
    $("#out").onclick = $("#out2").onclick = function() {
      LBAuth.signOut();
      location.reload();
    };
    function dueText(o) {
      return o.tier === "review" ? "A doctor and our team are reviewing your plan. Expected 24 to 48 hours after payment." : "Our team is reviewing your plan. Expected 6 to 12 hours after payment.";
    }
    var VIEWS = ["home", "plan", "acct", "help"];
    function showView(v) {
      VIEWS.forEach(function(k) {
        $("#v-" + k).hidden = k !== v;
      });
      document.querySelectorAll(".snav button").forEach(function(b) {
        var on = b.dataset.view === v;
        b.classList.toggle("on", on);
        if (on) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      window.scrollTo(0, 0);
    }
    document.querySelectorAll(".snav button").forEach(function(b) {
      b.addEventListener("click", function() {
        showView(b.dataset.view || "home");
      });
    });
    var sub = function(title, text) {
      return h("div", { class: "topbar" }, h("div", {}, h("h1", {}, title), text ? h("p", {}, text) : null));
    };
    function mealCards(d) {
      return h("div", { class: "meals" }, d.meals.map(function(m) {
        var kc = m.items.reduce(function(s, i) {
          return s + i.kcal;
        }, 0);
        return h(
          "div",
          { class: "mealcard" },
          h("div", { class: "band" }, m.label, h("span", {}, Math.round(kc) + " kcal")),
          m.name ? h("h4", {}, m.name) : null,
          h("ul", {}, m.items.map(function(i) {
            return h("li", {}, (i.pieces ? i.pieces + " " + (i.pieceName || "") + " " : "") + i.name, h("span", {}, i.grams + " g"));
          }))
        );
      }));
    }
    function planView(o, plan) {
      var box = h("div", { class: "aplan" }), tabs = h("div", { class: "days", role: "group", "aria-label": "Days" }), blocks = [];
      plan.days.forEach(function(d, di) {
        var b = h("button", { type: "button", "aria-pressed": di === 0 ? "true" : "false" }, "Day " + (di + 1));
        var blk = h("div", { class: "dayblock" }, mealCards(d), h("p", { class: "daytotal" }, "Day total: " + d.totals.kcal + " kcal, " + d.totals.p + " g protein"));
        blk.hidden = di !== 0;
        b.onclick = function() {
          tabs.querySelectorAll("button").forEach(function(x, k) {
            x.setAttribute("aria-pressed", String(k === di));
          });
          blocks.forEach(function(x, k) {
            x.hidden = k !== di;
          });
        };
        tabs.append(b);
        blocks.push(blk);
      });
      box.append(tabs);
      blocks.forEach(function(b) {
        box.append(b);
      });
      if (o.tips && o.tips.length) box.append(h("div", { class: "tips" }, h("h4", {}, "Tips for you"), h("ul", {}, o.tips.map(function(t) {
        return h("li", {}, t);
      }))));
      box.append(h("p", {}, h("button", { class: "btn o", type: "button", onclick: function(e) {
        pdf(o, plan, e.currentTarget);
      } }, h("span", {}, "Download PDF"))));
      return box;
    }
    function pdf(o, plan, btn) {
      var label = btn.textContent, t = plan.targets;
      btn.disabled = true;
      btn.textContent = "Preparing PDF…";
      fetch("/api/plan-pdf", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: (LBAuth.email() || "").split("@")[0], planName: "Love biteee plan", days: plan.days, targets: { kcal: t.kcal, protein: t.protein, carbs: t.carbs, fat: t.fat }, tips: o.tips || [] }) }).then(function(r) {
        if (!r.ok) throw 0;
        return r.blob();
      }).then(function(b) {
        var u = URL.createObjectURL(b), a = h("a", { href: u, download: "love-biteee-plan.pdf" });
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(function() {
          URL.revokeObjectURL(u);
        }, 5e3);
      }).catch(function() {
        window.print();
      }).then(function() {
        btn.disabled = false;
        btn.textContent = label;
      });
    }
    function payChange(j, done) {
      if (j.mode !== "live") return done();
      var open = function() {
        new window.Razorpay({ key: j.keyId, order_id: j.razorpayOrderId, amount: j.amount, currency: "INR", name: "Love biteee", prefill: { email: LBAuth.email() }, handler: done, modal: { ondismiss: function() {
          load();
        } } }).open();
      };
      if (window.Razorpay) return open();
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = open;
      document.head.append(s);
    }
    function changeBox(o, requests) {
      var open = requests.filter(function(r) {
        return r.order_id === o.id && (r.status === "open" || r.status === "awaiting_payment");
      })[0];
      var box = h("div", { class: "acard" });
      if (open) {
        box.append(h("h3", {}, "Your request is with our team"), h("p", {}, open.status === "awaiting_payment" ? "Waiting for payment." : "“" + open.message + "”"), h("p", { class: "fine" }, "Sent " + fmt(open.created_at) + ". We will email you when your updated plan is ready."));
        return box;
      }
      var now = Date.now(), free = now <= +new Date(o.free_until);
      box.append(h("h3", {}, free ? "Problem with your plan?" : "Need a change?"));
      box.append(h("p", {}, free ? "Tell us what is wrong. Changes are free until " + fmt(o.free_until) + ". We change your plan for free." : "The free 7 days ended on " + fmt(o.free_until) + ". Every change or new plan now costs ₹" + price + ", each time."));
      var ta = h("textarea", { rows: "3", maxlength: "800", "aria-label": "What is wrong or what do you want changed", placeholder: free ? "What is the problem? For example: I cannot eat paneer." : "What would you like changed?" }), err = h("p", { class: "err", role: "alert" });
      var btn = h("button", { class: "btn", type: "button" }, h("span", {}, free ? "Report a problem" : "Pay ₹" + price + " and request"));
      btn.onclick = function() {
        err.textContent = "";
        if (ta.value.trim().length < 5) {
          err.textContent = "Please write a few words.";
          return;
        }
        btn.disabled = true;
        var body = free ? { action: "report", order_id: o.id, message: ta.value } : { action: "change", order_id: o.id, message: ta.value, kind: "paid_change" };
        LBAuth.api("/api/account", body).then(function(r) {
          var ERR = { window_closed: "The free 7 days ended. Reload to request a ₹" + price + " change.", already_open: "You already have an open request.", slow_down: "Too many tries. Wait a few minutes." };
          if (!r.ok) {
            btn.disabled = false;
            err.textContent = r.j.error && ERR[r.j.error] || "Something went wrong. Nothing was charged.";
            return;
          }
          payChange(r.j, load);
        });
      };
      box.append(ta, err, btn);
      return box;
    }
    function trackBox(logs) {
      var box = h("div", { class: "acard" }, h("h3", {}, "Track your progress"), h("p", { class: "fine" }, "Add today’s weight and how much of your plan you followed."));
      var w = h("input", { type: "number", step: "0.1", min: "25", max: "300", inputmode: "decimal", "aria-label": "Weight in kg", placeholder: "Weight (kg)" });
      var f = h("input", { type: "number", step: "5", min: "0", max: "100", inputmode: "numeric", "aria-label": "Percent of plan followed", placeholder: "% followed" });
      var msg = h("p", { class: "fine", role: "status" });
      box.append(h("div", { class: "trow" }, w, f), h("button", { class: "btn", type: "button", onclick: function() {
        if (!w.value && !f.value) {
          msg.textContent = "Enter a weight or a percentage.";
          return;
        }
        LBAuth.api("/api/account", { action: "log", weight_kg: w.value, followed_pct: f.value }).then(function(r) {
          if (r.ok) load();
          else msg.textContent = "Check the numbers and try again.";
        });
      } }, h("span", {}, "Save today")), msg);
      var ws = logs.filter(function(l) {
        return l.weight_kg != null;
      }).slice().reverse();
      if (ws.length > 1) {
        var vals = ws.map(function(l) {
          return +l.weight_kg;
        }), mn = Math.min.apply(0, vals), mx = Math.max.apply(0, vals), W = 300, H = 70, rng = mx - mn || 1;
        var pts = vals.map(function(v, i) {
          return (i * W / (vals.length - 1)).toFixed(1) + "," + (H - 6 - (v - mn) / rng * (H - 12)).toFixed(1);
        }).join(" ");
        var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 " + W + " " + H);
        svg.setAttribute("class", "spark");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "Weight trend from " + vals[0] + " to " + vals[vals.length - 1] + " kg");
        var pl = document.createElementNS(ns, "polyline");
        pl.setAttribute("points", pts);
        pl.setAttribute("fill", "none");
        pl.setAttribute("stroke", "#8B1A40");
        pl.setAttribute("stroke-width", "3");
        svg.append(pl);
        box.append(svg, h("p", { class: "fine" }, vals[0] + " kg to " + vals[vals.length - 1] + " kg"));
      }
      if (logs.length) box.append(h("ul", { class: "logs" }, logs.slice(0, 7).map(function(l) {
        return h("li", {}, fmt(l.day) + ": " + (l.weight_kg != null ? l.weight_kg + " kg" : "") + (l.weight_kg != null && l.followed_pct != null ? ", " : "") + (l.followed_pct != null ? l.followed_pct + "% followed" : ""));
      })));
      return box;
    }
    function statusOf(o) {
      return o.status === "sent" || o.status === "approved" ? "Ready" : o.status === "failed" ? "Not approved" : o.tier === "review" ? "In review" : "Preparing";
    }
    function noPlanText(o) {
      if (o.status === "failed") return h("p", {}, "We could not approve this plan. We will contact you, and you can ask for a full refund (see Refunds and changes). Your order reference is " + o.id.slice(0, 8).toUpperCase() + ".");
      return h("div", {}, h("p", {}, dueText(o)), h("p", { class: "fine" }, o.tier === "review" ? "A doctor reviews every plan for a medical condition or allergy before it is sent." : "If this takes more than a few minutes, our team is checking it. We will email you."));
    }
    function render(d) {
      price = d.price || 99;
      var name = d.email.split("@")[0];
      $("#who").textContent = d.email;
      $("#who2").textContent = d.email;
      $("#none").hidden = d.orders.length > 0;
      var home = $("#v-home"), planV = $("#v-plan"), acct = $("#v-acct");
      home.replaceChildren();
      planV.replaceChildren();
      acct.replaceChildren();
      var STATUS = { open: "with our team", awaiting_payment: "waiting for payment", done: "done", rejected: "could not be done" };
      var cur = d.orders[0];
      home.append(sub("Welcome back, " + name + ".", "Your plan, your progress, and changes in one place."));
      if (cur) {
        var ready = statusOf(cur) === "Ready", go = h("button", { class: "btn gold", type: "button", onclick: function() {
          showView("plan");
        } }, h("span", {}, ready ? "View my diet plan →" : "See plan status →"));
        var step = ready ? 4 : 2;
        var stepper = h("ol", { class: "steps", "aria-label": "Plan progress" }, ["Ordered", cur.tier === "review" ? "In review" : "Preparing", "Ready"].map(function(t2, i) {
          return h("li", { class: i + 1 < step ? "done" : i + 1 === step ? "now" : "" }, h("i", {}, i + 1 < step ? "✓" : String(i + 1)), t2);
        }));
        home.append(h("div", { class: "hero photo" }, h("span", { class: "badge " + (ready ? "g" : "a") }, statusOf(cur)), h("h2", {}, ready ? "Your personalised diet plan is ready" : "Your plan is with our team"), h("p", {}, ready ? "Ordered " + fmt(cur.created_at) + (cur.sent_at ? ". Sent " + fmt(cur.sent_at) + ". Free changes until " + fmt(cur.free_until) + "." : "") : dueText(cur)), go));
        home.append(h("div", { class: "card" }, stepper));
        if (cur.plan_json) {
          var t = cur.plan_json.targets, d1 = cur.plan_json.days[0];
          var tl = function(n, l, c) {
            return h("div", { class: "tile " + c }, h("b", {}, n), h("small", {}, l));
          };
          home.append(h("div", { class: "tiles" }, tl(String(t.kcal), "kcal a day", "k"), tl(t.protein + " g", "protein", "p"), tl(t.carbs + " g", "carbs", "c"), tl(t.fat + " g", "fat", "f")));
          home.append(h(
            "div",
            { class: "grid2" },
            h("div", {}, h("h3", { style: "margin:0 0 10px" }, "A look at Day 1"), mealCards(d1), h("p", { class: "daytotal" }, "Day total: " + d1.totals.kcal + " kcal, " + d1.totals.p + " g protein")),
            h("div", { class: "card" }, h("h3", {}, "Your progress"), d.logs.length ? h("div", {}, h("p", { class: "big" }, d.logs[0].weight_kg != null ? d.logs[0].weight_kg + " kg" : d.logs[0].followed_pct + "% followed"), h("p", { class: "fine" }, "Latest entry, " + fmt(d.logs[0].day) + (d.logs[0].followed_pct != null && d.logs[0].weight_kg != null ? ", " + d.logs[0].followed_pct + "% followed" : ""))) : h("p", { class: "fine" }, "No entries yet. Add your weight under My account to see your progress here."), h("button", { class: "btn o", type: "button", style: "margin-top:12px", onclick: function() {
              showView("acct");
            } }, h("span", {}, "Track progress")))
          ));
        }
      }
      planV.append(sub("My diet plan", d.orders.length > 1 ? "Every plan you have bought is here." : "Your personalised weekly meal plan."));
      var cards = [], picks = [];
      var pickPlan = function(n) {
        cards.forEach(function(c, k) {
          c.hidden = k !== n;
        });
        picks.forEach(function(p, k) {
          p.setAttribute("aria-pressed", String(k === n));
        });
      };
      d.orders.forEach(function(o, i) {
        var card = h("div", { class: "card" });
        card.append(h("div", { class: "ahead" }, h("h2", {}, "Plan ordered " + fmt(o.created_at)), h("span", { class: "badge " + (statusOf(o) === "Ready" ? "g" : "a") }, statusOf(o))));
        card.append(h("p", { class: "fine" }, "Reference " + o.id.slice(0, 8).toUpperCase() + (o.sent_at ? ". Sent " + fmt(o.sent_at) + ". Free changes until " + fmt(o.free_until) + "." : "")));
        if (o.plan_json) card.append(planView(o, o.plan_json));
        else card.append(noPlanText(o));
        card.hidden = i !== 0;
        cards.push(card);
        picks.push(h("button", { type: "button", "aria-pressed": String(i === 0), onclick: function() {
          pickPlan(i);
        } }, fmt(o.created_at) + " · " + statusOf(o)));
      });
      if (d.orders.length > 1) planV.append(h("p", { class: "fine", style: "margin:0 0 6px" }, "All your plans (" + d.orders.length + ")"), h("div", { class: "days plans", role: "group", "aria-label": "All your plans" }, picks));
      cards.forEach(function(c) {
        planV.append(c);
      });
      acct.append(sub("My account", d.email));
      if (cur && cur.status === "sent") acct.append(h("div", { class: "grid2" }, changeBox(cur, d.requests), trackBox(d.logs)));
      if (d.requests.length) acct.append(h("div", { class: "acard" }, h("h3", {}, "Your requests"), h("ul", { class: "logs" }, d.requests.map(function(r) {
        return h("li", {}, fmt(r.created_at) + ": " + (r.kind === "report" ? "Problem report" : r.kind === "new_plan" ? "New plan" : "Change") + " – " + (STATUS[r.status] || r.status));
      }))));
      acct.append(deleteBox());
    }
    function deleteBox() {
      var msg = h("p", { class: "fine", role: "status" });
      var btn = h("button", { class: "linkbtn", type: "button", onclick: function() {
        if (!confirm("Delete your account? Your personal details, health details and plan are removed and cannot be brought back. Payment records stay, without your health details.")) return;
        msg.textContent = "Deleting…";
        LBAuth.api("/api/account", { action: "delete_account", confirm: true }).then(function(r) {
          if (r.ok) {
            LBAuth.signOut();
            location.href = "index.html";
          } else msg.textContent = r.j && r.j.error === "in_review" ? "Your plan is still being prepared. Please wait until it is ready, then delete your account." : "Could not delete the account. Please try again or use the data requests page.";
        });
      } }, "Delete my account and data");
      return h("div", { class: "acard" }, h("h3", {}, "Your data"), h("p", { class: "fine" }, "You can delete your account and the personal and health details we hold. See our privacy policy for what we keep by law."), btn, msg);
    }
    function load() {
      LBAuth.api("/api/account").then(function(r) {
        if (r.status === 401) {
          LBAuth.signOut();
          $("#authpage").hidden = false;
          $("#auth").hidden = false;
          $("#dash").hidden = true;
          return;
        }
        $("#authpage").hidden = true;
        $("#auth").hidden = true;
        $("#dash").hidden = false;
        if (!r.ok) {
          $("#v-home").textContent = "Could not load your account. Please try again.";
          return;
        }
        render(r.j);
      });
    }
    function boot() {
      LBAuth.fromLink().then(function(x) {
        if (x && x.error) {
          $("#aerr").textContent = x.error;
          return;
        }
        if (!x) {
          if (LBAuth.email()) load();
          return;
        }
        $("#auth").hidden = true;
        $("#setpw").hidden = false;
        $("#spt").textContent = x.type === "invite" ? "Welcome. Set your password" : "Set a new password";
        $("#sps").textContent = (x.email ? x.email + ". " : "") + "Choose a password of at least 8 characters.";
        $("#spf").addEventListener("submit", function(ev) {
          ev.preventDefault();
          var a = $("#sp1").value, b = $("#sp2").value, er = $("#sperr");
          er.textContent = "";
          if (a.length < 8) {
            er.textContent = "Use at least 8 characters.";
            return;
          }
          if (a !== b) {
            er.textContent = "The two passwords do not match.";
            return;
          }
          $("#spb").disabled = true;
          LBAuth.setPassword(a).then(function(r) {
            if (r.error) {
              er.textContent = r.error;
              $("#spb").disabled = false;
              return;
            }
            LBAuth.api("/api/review").then(function(rv) {
              if (rv.status === 200) {
                location.href = "review.html";
              } else {
                $("#setpw").hidden = true;
                load();
              }
            });
          });
        });
      });
    }
    boot();
  })();
})();
