import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, AlertCircle, Loader } from "lucide-react";
import { api } from "../../service/api";
import {
  PageContainer,
  Card,
  Alert,
  Button,
} from "../../styles/StyledComponents";
import styled from "styled-components";

const CenterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
`;

const IconWrapper = styled.div`
  margin-bottom: 20px;

  svg {
    width: 64px;
    height: 64px;
  }
`;

const VerifyEmailView = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setError("Invalid verification link");
        setLoading(false);
        return;
      }

      try {
        await api.verifyEmail(token);
        setVerified(true);

        setTimeout(() => navigate("/login"), 3000);
      } catch (err) {
        setError(err.message || "Verification failed");
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [searchParams, navigate]);

  return (
    <PageContainer>
      <Card>
        {loading && (
          <CenterContent>
            <IconWrapper>
              <Loader
                size={64}
                className="animate-spin"
                style={{ color: "#4F46E5" }}
              />
            </IconWrapper>
            <h2>Verifying your email...</h2>
            <p style={{ color: "#6b7280", marginTop: "10px" }}>
              Please wait while we verify your FUOYE email address.
            </p>
          </CenterContent>
        )}

        {verified && !loading && (
          <CenterContent>
            <IconWrapper>
              <CheckCircle size={64} style={{ color: "#10b981" }} />
            </IconWrapper>
            <h2 style={{ color: "#10b981" }}>Email Verified!</h2>
            <p style={{ color: "#6b7280", marginTop: "10px" }}>
              Your email has been successfully verified.
            </p>
            <p style={{ color: "#6b7280", marginTop: "5px" }}>
              Your Voter ID has been sent to your inbox. Redirecting to login...
            </p>
            <Button
              onClick={() => navigate("/login")}
              style={{ marginTop: "20px" }}
            >
              Go to Login
            </Button>
          </CenterContent>
        )}

        {error && !loading && (
          <CenterContent>
            <IconWrapper>
              <AlertCircle size={64} style={{ color: "#ef4444" }} />
            </IconWrapper>
            <Alert type="error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </Alert>
            <p style={{ color: "#6b7280", marginTop: "20px" }}>
              The verification link may be expired or invalid.
            </p>
            <Button
              onClick={() => navigate("/register")}
              style={{ marginTop: "20px" }}
            >
              Try Registering Again
            </Button>
          </CenterContent>
        )}
      </Card>
    </PageContainer>
  );
};

export default VerifyEmailView;
