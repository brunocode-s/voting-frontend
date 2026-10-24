import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import {
  Shield,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Camera,
  X,
  Info,
  ChevronRight,
  Lock,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

// ── Animations ────────────────────────────────────────────────────────────────
const fadeIn = keyframes`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }`;
const spin = keyframes`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`;
const pulse = keyframes`0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,.4); } 70% { box-shadow: 0 0 0 10px rgba(16,185,129,0); }`;

// ── Styled components ─────────────────────────────────────────────────────────
const Wrap = styled.div`
  animation: ${fadeIn} 0.3s ease;
  font-family: "DM Sans", sans-serif;
`;

const Card = styled.div`
  background: white;
  border-radius: 1rem;
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.08),
    0 4px 16px rgba(0, 0, 0, 0.04);
  overflow: hidden;
`;

const CardHeader = styled.div`
  background: #064e3b;
  padding: ${(p) => (p.compact ? "1.25rem 1.5rem" : "2rem")};
  color: white;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const HeaderIcon = styled.div`
  width: ${(p) => (p.compact ? "40px" : "52px")};
  height: ${(p) => (p.compact ? "40px" : "52px")};
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  backdrop-filter: blur(8px);
`;

const HeaderText = styled.div``;
const HeaderTitle = styled.h2`
  font-size: ${(p) => (p.compact ? "1rem" : "1.25rem")};
  font-weight: 700;
  margin: 0 0 0.25rem;
`;
const HeaderSub = styled.p`
  font-size: 0.8125rem;
  opacity: 0.8;
  margin: 0;
`;

const Body = styled.div`
  padding: ${(p) => (p.compact ? "1.25rem" : "2rem")};
`;

// ── Verified state ─────────────────────────────────────────────────────────────
const VerifiedBanner = styled.div`
  background: #f0fdf4;
  border: 1px solid #86efac;
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: ${pulse} 2s ease 0s 2;
`;
const VerifiedIcon = styled.div`
  width: 44px;
  height: 44px;
  background: #dcfce7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #16a34a;
`;
const VerifiedTitle = styled.p`
  font-weight: 700;
  color: #166534;
  margin: 0 0 0.25rem;
`;
const VerifiedSub = styled.p`
  font-size: 0.8125rem;
  color: #4ade80;
  margin: 0;
`;

const StatRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 1rem;
`;
const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(p) => (p.ok ? "#dcfce7" : "#fee2e2")};
  color: ${(p) => (p.ok ? "#166534" : "#991b1b")};
`;

// ── Form ──────────────────────────────────────────────────────────────────────
const FormGroup = styled.div`
  margin-bottom: 1.125rem;
`;
const Label = styled.label`
  display: block;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.375rem;
  span.req {
    color: #ef4444;
    margin-left: 2px;
  }
`;
const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1.5px solid ${(p) => (p.error ? "#ef4444" : "#e5e7eb")};
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  color: #111827;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
  box-sizing: border-box;
  &:focus {
    outline: none;
    border-color: ${(p) => (p.error ? "#ef4444" : "#10b981")};
    box-shadow: 0 0 0 3px
      ${(p) => (p.error ? "rgba(239,68,68,.1)" : "rgba(16,185,129,.1)")};
  }
  &:disabled {
    background: #f9fafb;
    cursor: not-allowed;
  }
`;
const FieldHint = styled.p`
  font-size: 0.75rem;
  color: #6b7280;
  margin: 0.375rem 0 0;
`;
const FieldError = styled.p`
  font-size: 0.75rem;
  color: #ef4444;
  margin: 0.375rem 0 0;
`;

const Counter = styled.span`
  float: right;
  font-size: 0.75rem;
  color: ${(p) => (p.done ? "#10b981" : "#9ca3af")};
`;

// ── Info box ──────────────────────────────────────────────────────────────────
const InfoBox = styled.div`
  background: #eff6ff;
  border-left: 3px solid #3b82f6;
  border-radius: 0.5rem;
  padding: 0.875rem 1rem;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 1.25rem;
`;
const InfoContent = styled.div`
  font-size: 0.8125rem;
  color: #1e40af;
  line-height: 1.55;
  strong {
    display: block;
    margin-bottom: 0.25rem;
  }
`;

// ── Alert ─────────────────────────────────────────────────────────────────────
const AlertBox = styled.div`
  background: ${(p) => (p.type === "error" ? "#fef2f2" : "#f0fdf4")};
  border-left: 3px solid ${(p) => (p.type === "error" ? "#ef4444" : "#10b981")};
  border-radius: 0.5rem;
  padding: 0.875rem 1rem;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 1.25rem;
  font-size: 0.875rem;
  color: ${(p) => (p.type === "error" ? "#b91c1c" : "#166534")};
`;

// ── Submit button ─────────────────────────────────────────────────────────────
const SubmitBtn = styled.button`
  width: 100%;
  padding: 0.9375rem;
  background: ${(p) =>
    p.disabled
      ? "#e5e7eb"
      : "#064e3b" };
  color: ${(p) => (p.disabled ? "#9ca3af" : "white")};
  border: none;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 700;
  cursor: ${(p) => (p.disabled ? "not-allowed" : "pointer")};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.25s;
  box-shadow: ${(p) =>
    p.disabled ? "none" : "0 4px 14px rgba(16,185,129,.35)"};
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }
`;
const Spinner = styled(RefreshCw)`
  animation: ${spin} 1s linear infinite;
`;

// ═══════════════════════════════════════════════════════════════════════════════
// Component
// ═══════════════════════════════════════════════════════════════════════════════
const NINVerification = ({ onVerified, compact = false }) => {
  const [status, setStatus] = useState(null); // from /api/nin/status
  const [loadingStatus, setLS] = useState(true);

  const [nin, setNin] = useState("");

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // ── Load current NIN status on mount ──────────────────────────────────────
  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    try {
      setLS(true);
      const res = await fetch(`${API_BASE}/api/nin/status`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
        if (data.nin_verified && onVerified) onVerified(data);
      }
    } catch {
      // silently fail — user will see the form
    } finally {
      setLS(false);
    }
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!nin || nin.length !== 11 || !/^\d+$/.test(nin))
      e.nin = "NIN must be exactly 11 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setApiError("");

    try {
      const body = { nin };

      const res = await fetch(`${API_BASE}/api/nin/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setApiError(data.error || "Verification failed. Please try again.");
        return;
      }

      // Success — refresh status
      await fetchStatus();
      if (onVerified) onVerified(data);
    } catch {
      setApiError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Derived step progress ──────────────────────────────────────────────────
  const ninOk = nin.length === 11 && /^\d+$/.test(nin);

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loadingStatus) {
    return (
      <Wrap>
        <Card>
          <CardHeader compact={compact}>
            <HeaderIcon compact={compact}>
              <Shield size={compact ? 20 : 26} />
            </HeaderIcon>
            <HeaderText>
              <HeaderTitle compact={compact}>NIN Verification</HeaderTitle>
              <HeaderSub>Checking your status…</HeaderSub>
            </HeaderText>
          </CardHeader>
          <Body
            compact={compact}
            style={{ textAlign: "center", padding: "2rem" }}
          >
            <Spinner size={32} color="#10b981" />
          </Body>
        </Card>
      </Wrap>
    );
  }

  // ── Already verified ───────────────────────────────────────────────────────
  if (status?.nin_verified) {
    return (
      <Wrap>
        <Card>
          <CardHeader compact={compact}>
            <HeaderIcon compact={compact}>
              <Shield size={compact ? 20 : 26} />
            </HeaderIcon>
            <HeaderText>
              <HeaderTitle compact={compact}>NIN Verification</HeaderTitle>
              <HeaderSub>Identity confirmed</HeaderSub>
            </HeaderText>
          </CardHeader>
          <Body compact={compact}>
            <VerifiedBanner>
              <VerifiedIcon>
                <CheckCircle size={24} />
              </VerifiedIcon>
              <div>
                <VerifiedTitle>NIN Verified ✓</VerifiedTitle>
                <VerifiedSub>
                  Verified on{" "}
                  {status.nin_verified_at
                    ? new Date(status.nin_verified_at).toLocaleDateString(
                        "en-NG",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )
                    : "—"}
                </VerifiedSub>
              </div>
            </VerifiedBanner>

            <StatRow>
              <Pill ok={status.nin_data_matched}>
                <CheckCircle size={12} />
                {status.nin_data_matched ? "Name matched" : "Data mismatch"}
              </Pill>
              <Pill ok={status.can_vote}>
                <Lock size={12} />
                {status.can_vote ? "Eligible to vote" : "Not yet eligible"}
              </Pill>
            </StatRow>
          </Body>
        </Card>
      </Wrap>
    );
  }

  // ── Verification form ──────────────────────────────────────────────────────
  return (
    <Wrap>
      <Card>
        <CardHeader compact={compact}>
          <HeaderIcon compact={compact}>
            <Shield size={compact ? 20 : 26} />
          </HeaderIcon>
          <HeaderText>
            <HeaderTitle compact={compact}>Verify Your NIN</HeaderTitle>
            <HeaderSub>Required to cast your vote</HeaderSub>
          </HeaderText>
        </CardHeader>

        <Body compact={compact}>
          <InfoBox>
            <Info
              size={16}
              color="#3b82f6"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <InfoContent>
              <strong>Why is NIN required?</strong>
              Your National Identification Number ensures one person = one vote,
              prevents duplicate accounts, and validates your identity against
              government records. Your NIN is hashed and never stored in plain
              text.
            </InfoContent>
          </InfoBox>

          {apiError && (
            <AlertBox type="error">
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{apiError}</span>
            </AlertBox>
          )}

          {/* NIN field */}
          <FormGroup>
            <Label>
              National Identification Number (NIN)
              <span className="req">*</span>
              <Counter done={nin.length === 11}>{nin.length}/11</Counter>
            </Label>
            <Input
              type="text"
              inputMode="numeric"
              maxLength={11}
              value={nin}
              error={!!errors.nin}
              disabled={submitting}
              placeholder="Enter your 11-digit NIN"
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "");
                if (v.length <= 11) setNin(v);
                if (errors.nin) setErrors((prev) => ({ ...prev, nin: "" }));
              }}
            />
            {errors.nin ? (
              <FieldError>{errors.nin}</FieldError>
            ) : (
              <FieldHint>
                Digits only • encrypted &amp; never displayed
              </FieldHint>
            )}
          </FormGroup>

          <SubmitBtn
            disabled={submitting || !ninOk}
            onClick={handleSubmit}
            style={{ marginTop: "1.5rem" }}
          >
            {submitting ? (
              <>
                <Spinner size={20} /> Verifying…
              </>
            ) : (
              <>
                <Shield size={20} />
                Verify NIN
                <ChevronRight size={18} />
              </>
            )}
          </SubmitBtn>

          <FieldHint style={{ textAlign: "center", marginTop: ".75rem" }}>
            Secured by Interswitch Identity API · End-to-end encrypted
          </FieldHint>
        </Body>
      </Card>
    </Wrap>
  );
};

export default NINVerification;
