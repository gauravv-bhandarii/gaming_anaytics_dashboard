require("dotenv").config();

const express  = require("express");
const session  = require("express-session");
const passport = require("passport");
const GoogleStrategy  = require("passport-google-oauth20").Strategy;
const DiscordStrategy = require("passport-discord").Strategy;
const path = require("path");

const app = express();
const PORT    = process.env.PORT     || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

/* ─── Serve static files ──────────────────────────────────── */
app.use(express.static(path.join(__dirname)));

/* ─── Session ─────────────────────────────────────────────── */
app.use(
  session({
    secret: process.env.SESSION_SECRET || "pulsegrid-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 h
    },
  })
);

/* ─── Passport init ───────────────────────────────────────── */
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

/* ─── Google strategy ─────────────────────────────────────── */
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_ID !== "your-google-client-id-here") {
  passport.use(
    new GoogleStrategy(
      {
        clientID:     process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL:  `${BASE_URL}/auth/google/callback`,
      },
      (_accessToken, _refreshToken, profile, done) => {
        const user = {
          id:       profile.id,
          name:     profile.displayName,
          email:    profile.emails?.[0]?.value ?? "",
          avatar:   (profile.displayName?.[0] ?? "G").toUpperCase(),
          photo:    profile.photos?.[0]?.value ?? null,
          provider: "google",
        };
        return done(null, user);
      }
    )
  );
}

/* ─── Discord strategy ────────────────────────────────────── */
if (process.env.DISCORD_CLIENT_ID && process.env.DISCORD_CLIENT_ID !== "your-discord-client-id-here") {
  passport.use(
    new DiscordStrategy(
      {
        clientID:     process.env.DISCORD_CLIENT_ID,
        clientSecret: process.env.DISCORD_CLIENT_SECRET,
        callbackURL:  `${BASE_URL}/auth/discord/callback`,
        scope:        ["identify", "email"],
      },
      (_accessToken, _refreshToken, profile, done) => {
        const user = {
          id:       profile.id,
          name:     profile.username,
          email:    profile.email ?? "",
          avatar:   (profile.username?.[0] ?? "D").toUpperCase(),
          photo:    profile.avatar
            ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
            : null,
          provider: "discord",
        };
        return done(null, user);
      }
    )
  );
}

/* ─── Auth routes ─────────────────────────────────────────── */

// Google
app.get("/auth/google", (req, res, next) => {
  if (!passport._strategies["google"]) {
    return res.redirect("/login.html?error=google-not-configured");
  }
  passport.authenticate("google", { scope: ["profile", "email"] })(req, res, next);
});

app.get(
  "/auth/google/callback",
  (req, res, next) => {
    passport.authenticate("google", { failureRedirect: "/login.html?error=google-failed" })(req, res, next);
  },
  (_req, res) => res.redirect("/index.html")
);

// Discord
app.get("/auth/discord", (req, res, next) => {
  if (!passport._strategies["discord"]) {
    return res.redirect("/login.html?error=discord-not-configured");
  }
  passport.authenticate("discord")(req, res, next);
});

app.get(
  "/auth/discord/callback",
  (req, res, next) => {
    passport.authenticate("discord", { failureRedirect: "/login.html?error=discord-failed" })(req, res, next);
  },
  (_req, res) => res.redirect("/index.html")
);

/* ─── API: who am I? ──────────────────────────────────────── */
app.get("/api/me", (req, res) => {
  if (req.isAuthenticated() && req.user) {
    return res.json({ authenticated: true, user: req.user });
  }
  res.json({ authenticated: false });
});

/* ─── Logout ──────────────────────────────────────────────── */
app.get("/auth/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.redirect("/login.html");
    });
  });
});

/* ─── Catch-all: serve index.html ─────────────────────────── */
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

/* ─── Start ───────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n⚡ PulseGrid running at http://localhost:${PORT}`);
  console.log(`   Login page : http://localhost:${PORT}/login.html`);
  console.log(`   Dashboard  : http://localhost:${PORT}/index.html`);

  const googleOk  = !!passport._strategies["google"];
  const discordOk = !!passport._strategies["discord"];
  console.log(`\n   Google  OAuth : ${googleOk  ? "✓ Configured" : "✗ Not configured (add GOOGLE_CLIENT_ID to .env)"}`);
  console.log(`   Discord OAuth : ${discordOk ? "✓ Configured" : "✗ Not configured (add DISCORD_CLIENT_ID to .env)"}\n`);
});
