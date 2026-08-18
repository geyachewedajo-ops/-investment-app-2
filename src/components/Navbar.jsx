import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://investment-app-2-3.onrender.com";

export default function Navbar({ user }) {
  const [open, setOpen] = useState(false);
  const [referralCount, setReferralCount] = useState(0);

  const closeMenu = () => setOpen(false);

  // =========================
  // REFERRAL CODE
  // =========================

  const referralCode = user?.referralCode || "";

  const referralLink = referralCode
    ? `${window.location.origin}/register?ref=${referralCode}`
    : "";

  // =========================
  // GET REFERRAL MEMBER COUNT
  // =========================

  useEffect(() => {
    let cancelled = false;

    const getReferralCount = async () => {
      if (
        user?.role !== "customer" ||
        !referralCode
      ) {
        setReferralCount(0);
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/auth/referrals/code/${encodeURIComponent(
            referralCode
          )}`
        );

        const data = await response.json();

        if (!cancelled && data.success) {
          setReferralCount(
            Number(data.referralCount || 0)
          );
        }
      } catch (error) {
        console.error(
          "GET REFERRAL COUNT ERROR:",
          error
        );

        if (!cancelled) {
          setReferralCount(0);
        }
      }
    };

    getReferralCount();

    return () => {
      cancelled = true;
    };
  }, [user?.role, referralCode]);

  // =========================
  // COPY REFERRAL LINK
  // =========================

  const copyReferralLink = async () => {
    if (!referralLink) {
      alert("Referral code is not available.");
      return;
    }

    try {
      await navigator.clipboard.writeText(
        referralLink
      );

      alert("Referral link copied!");
    } catch (error) {
      console.error(
        "COPY REFERRAL ERROR:",
        error
      );

      alert(
        "Unable to copy referral link."
      );
    }
  };

  // =========================
  // SHARE REFERRAL LINK
  // =========================

  const shareReferralLink = async () => {
    if (!referralLink) {
      alert("Referral code is not available.");
      return;
    }

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Osunburg Investment",
          text:
            "Join Osunburg Investment using my referral link:",
          url: referralLink,
        });
      } else {
        await navigator.clipboard.writeText(
          referralLink
        );

        alert(
          "Sharing is not supported on this browser. Referral link copied instead!"
        );
      }
    } catch (error) {
      console.log(
        "Share cancelled or failed:",
        error
      );
    }
  };

  // =========================
  // PAGE
  // =========================

  return (
    <nav className="nav">

      {/* LOGO */}
      <h2 className="logo">
        💎 Osunburg Investment
      </h2>

      {/* MOBILE MENU BUTTON */}
      <div
        className="hamburger"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </div>

      {/* NAVIGATION */}
      <ul
        className={
          open
            ? "nav-menu active"
            : "nav-menu"
        }
      >

        {/* HOME */}
        <li>
          <Link
            to="/"
            onClick={closeMenu}
          >
            🏠 Home
          </Link>
        </li>

        {/* INVESTMENT PLANS */}
        <li>
          <Link
            to="/menu"
            onClick={closeMenu}
          >
            📈 Investment Plans
          </Link>
        </li>

        {/* WITHDRAW */}
        <li>
          <Link
            to="/withdraw"
            onClick={closeMenu}
          >
            💸 Withdraw
          </Link>
        </li>

        {/* ABOUT */}
        <li>
          <Link
            to="/about"
            onClick={closeMenu}
          >
            ℹ️ About
          </Link>
        </li>

        {/* CONTACT */}
        <li>
          <Link
            to="/contact"
            onClick={closeMenu}
          >
            📞 Contact
          </Link>
        </li>

        {/* =========================
            REFERRAL SECTION
        ========================= */}

        {user?.role === "customer" &&
          referralCode && (
            <li className="referral-menu">

              <div className="referral-title">
                🎁 Refer & Earn
              </div>

              {/* REFERRAL MEMBERS */}
              <div className="referral-earnings">
                👥 Referral Members:
                <strong>
                  {referralCount}
                </strong>
              </div>

              {/* REFERRAL CODE */}
              <div className="referral-code">
                Your Code:
                <strong>
                  {referralCode}
                </strong>
              </div>

              {/* REFERRAL BALANCE */}
              <div className="referral-earnings">
                💰 Referral Balance:
                <strong>
                  {Number(
                    user?.referralBalance || 0
                  ).toFixed(2)}{" "}
                  ETB
                </strong>
              </div>

              {/* TOTAL REFERRAL EARNINGS */}
              <div className="referral-earnings">
                📊 Total Referral Earnings:
                <strong>
                  {Number(
                    user?.totalReferralEarnings ||
                      0
                  ).toFixed(2)}{" "}
                  ETB
                </strong>
              </div>

              {/* COPY */}
              <button
                type="button"
                onClick={copyReferralLink}
                className="referral-button"
              >
                📋 Copy Referral Link
              </button>

              {/* SHARE */}
              <button
                type="button"
                onClick={shareReferralLink}
                className="referral-button"
              >
                📤 Share Referral Link
              </button>

            </li>
          )}

        {/* =========================
            ADMIN ONLY
        ========================= */}

        {user?.role === "admin" && (
          <li>
            <Link
              to="/admin"
              onClick={closeMenu}
            >
              🛡️ Admin
            </Link>
          </li>
        )}

      </ul>
    </nav>
  );
}
