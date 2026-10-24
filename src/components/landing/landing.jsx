import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import {
  Vote,
  Shield,
  Zap,
  ChevronRight,
  Lock,
  Eye,
  Database,
  AlertCircle,
  CheckCircle,
  UserCheck,
  BarChart3,
  Twitter,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

// Hero Section
const HeroSection = styled.section`
  min-height: 90vh;
  background: linear-gradient(135deg, #167eea 0%, #164ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.1) 0%,
      transparent 70%
    );
    animation: pulse 8s ease-in-out infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 1;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const TextContent = styled.div`
  color: white;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
`;

const Heading = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subheading = styled.p`
  font-size: 1.25rem;
  line-height: 1.8;
  opacity: 0.95;
  margin-bottom: 2rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: #167eea;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1.1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }
`;

const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  border: 2px solid white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: white;
    color: #167eea;
  }
`;

const VisualContent = styled.div`
  position: relative;
`;

const FloatingCard = styled.div`
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: float 6s ease-in-out infinite;

  @keyframes float {
    0%,
    100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const IconBox = styled.div`
  width: 60px;
  height: 60px;
  background: #167eea;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Stat = styled.div`
  text-align: center;

  h4 {
    font-size: 2rem;
    font-weight: 800;
    color: #167eea;
    margin-bottom: 0.25rem;
  }

  p {
    font-size: 0.875rem;
    color: #6b7280;
  }
`;

// Features Section
const FeaturesSection = styled.section`
  padding: 6rem 2rem;
  background: white;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 1.5rem;
  padding: 2.5rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-5px);
    border-color: #167eea;
    box-shadow: 0 20px 40px rgba(102, 126, 234, 0.1);
  }
`;

const FeatureIcon = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #167eea 0%, #164ba2 100%);
  border-radius: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 1.5rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.7;
`;

// How It Works Section
const HowItWorksSection = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
`;

const StepsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  position: relative;

  @media (min-width: 968px) {
    &::before {
      content: "";
      position: absolute;
      top: 60px;
      left: 15%;
      right: 15%;
      height: 2px;
      background: linear-gradient(90deg, #167eea 0%, #164ba2 100%);
      z-index: 0;
    }
  }
`;

const Step = styled.div`
  text-align: center;
  position: relative;
  z-index: 1;
`;

const StepNumber = styled.div`
  width: 120px;
  height: 120px;
  background: white;
  border: 4px solid #167eea;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  position: relative;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);
`;

const StepIcon = styled.div`
  color: #167eea;
`;

const StepTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
`;

const StepDescription = styled.p`
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
`;

// Security Section
const SecuritySection = styled.section`
  padding: 6rem 2rem;
  background: white;
`;

const SecurityContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const SecurityTextContent = styled.div``;

const Description = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.8;
  margin-bottom: 2rem;
`;

const SecurityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SecurityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 0.75rem;
  border-left: 4px solid #167eea;
`;

const SecurityIcon = styled.div`
  color: #167eea;
  flex-shrink: 0;
`;

const SecurityText = styled.div`
  h4 {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.25rem;
  }

  p {
    font-size: 0.875rem;
    color: #6b7280;
    line-height: 1.6;
  }
`;

const SecurityCard = styled.div`
  background: linear-gradient(135deg, #167eea 0%, #164ba2 100%);
  border-radius: 2rem;
  padding: 3rem;
  color: white;
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
`;

const SecurityCardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
`;

const Metric = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);

  h4 {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.875rem;
    opacity: 0.9;
  }
`;

// Footer Section
const FooterSection = styled.footer`
  background: #1f2937;
  color: white;
  padding: 4rem 2rem 2rem;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const BrandSection = styled.div``;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;

  h3 {
    font-size: 1.5rem;
    font-weight: 800;
  }
`;

const BrandDescription = styled.p`
  color: #9ca3af;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: #167eea;
    transform: translateY(-2px);
  }
`;

const FooterColumn = styled.div``;

const ColumnTitle = styled.h4`
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const FooterLinks = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FooterLink = styled.button`
  background: none;
  border: none;
  color: #9ca3af;
  cursor: pointer;
`;

const FooterBottom = styled.div`
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #9ca3af;
  font-size: 0.875rem;
`;

const LegalLinks = styled.div`
  display: flex;
  gap: 2rem;

  a {
    color: #9ca3af;
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.3s ease;
    cursor: pointer;

    &:hover {
      color: white;
    }
  }
`;

// ==================== MAIN COMPONENT ====================

const Landing = ({ onGetStarted }) => {
  const navigate = useNavigate();
  const features = [
    {
      icon: <Shield size={32} />,
      title: "ML Fraud Detection",
      description:
        "Advanced machine learning algorithms analyze voting patterns in real-time to detect and prevent fraudulent activities.",
    },
    {
      icon: <Zap size={32} />,
      title: "Real-Time Processing",
      description:
        "Instant vote processing and results with sub-second latency. See election results update live as votes come in.",
    },
    {
      icon: <Eye size={32} />,
      title: "Complete Transparency",
      description:
        "Full audit trail of all voting activities with detailed analytics and monitoring dashboards for administrators.",
    },
    {
      icon: <Lock size={32} />,
      title: "End-to-End Encryption",
      description:
        "Military-grade encryption protects your vote from submission to storage, ensuring complete privacy and security.",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Verified Integrity",
      description:
        "Each vote is cryptographically verified and cannot be altered or deleted once cast, maintaining election integrity.",
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Analytics Dashboard",
      description:
        "Comprehensive analytics and reporting tools provide deep insights into voter turnout and election statistics.",
    },
  ];

  const steps = [
    {
      icon: <UserCheck size={48} />,
      title: "Register",
      description:
        "Create your secure voter account with verified credentials and unique voter ID.",
    },
    {
      icon: <Vote size={48} />,
      title: "Cast Vote",
      description:
        "Select your candidate and submit your vote through our encrypted platform.",
    },
    {
      icon: <Shield size={48} />,
      title: "Verify",
      description:
        "Our ML system validates your vote and checks for any fraudulent activity.",
    },
    {
      icon: <CheckCircle size={48} />,
      title: "Confirm",
      description:
        "Receive instant confirmation and track your vote in the transparent ledger.",
    },
  ];

  const securityFeatures = [
    {
      icon: <Lock size={24} />,
      title: "End-to-End Encryption",
      description:
        "Military-grade 256-bit encryption protects every vote from submission to storage.",
    },
    {
      icon: <Eye size={24} />,
      title: "Real-Time Monitoring",
      description:
        "Continuous surveillance detects suspicious patterns and prevents fraud attempts.",
    },
    {
      icon: <Database size={24} />,
      title: "Immutable Records",
      description:
        "Blockchain-inspired ledger ensures votes cannot be altered or deleted.",
    },
    {
      icon: <AlertCircle size={24} />,
      title: "Anomaly Detection",
      description:
        "AI algorithms identify unusual voting patterns and flag potential fraud.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <TextContent>
            <Badge>
              <Shield size={16} />
              <span>Secured by Machine Learning</span>
            </Badge>
            <Heading>Democracy Powered by Advanced Technology</Heading>
            <Subheading>
              Experience the future of secure voting with our ML-powered fraud
              detection system. Every vote counts, and we ensure each one is
              legitimate.
            </Subheading>
            <ButtonGroup>
              <PrimaryButton onClick={() => navigate("/login")}>
                Start Voting
                <ChevronRight size={20} />
              </PrimaryButton>
              <SecondaryButton href="#features">Learn More</SecondaryButton>
            </ButtonGroup>
          </TextContent>

          <VisualContent>
            <FloatingCard>
              <CardHeader>
                <IconBox>
                  <Vote size={32} />
                </IconBox>
                <div>
                  <CardTitle>Live Election</CardTitle>
                  <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                    Real-time Monitoring
                  </p>
                </div>
              </CardHeader>

              <StatGrid>
                <Stat>
                  <h4>99.9%</h4>
                  <p>Accuracy</p>
                </Stat>
                <Stat>
                  <h4>1.2M+</h4>
                  <p>Votes Cast</p>
                </Stat>
                <Stat>
                  <h4>100%</h4>
                  <p>Secure</p>
                </Stat>
              </StatGrid>
            </FloatingCard>
          </VisualContent>
        </HeroContent>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection id="features">
        <Container>
          <SectionHeader>
            <SectionTitle>Powered by Advanced Technology</SectionTitle>
            <SectionSubtitle>
              Our platform combines cutting-edge security with ease of use to
              deliver a voting experience you can trust.
            </SectionSubtitle>
          </SectionHeader>

          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </Container>
      </FeaturesSection>

      {/* How It Works Section */}
      <HowItWorksSection id="how-it-works">
        <Container>
          <SectionHeader>
            <SectionTitle>How It Works</SectionTitle>
            <SectionSubtitle>
              Four simple steps to participate in secure, transparent elections.
            </SectionSubtitle>
          </SectionHeader>

          <StepsContainer>
            {steps.map((step, index) => (
              <Step key={index}>
                <StepNumber>
                  <StepIcon>{step.icon}</StepIcon>
                </StepNumber>
                <StepTitle>{step.title}</StepTitle>
                <StepDescription>{step.description}</StepDescription>
              </Step>
            ))}
          </StepsContainer>
        </Container>
      </HowItWorksSection>

      {/* Security Section */}
      <SecuritySection id="security">
        <Container>
          <SecurityContent>
            <SecurityTextContent>
              <SectionTitle>Security You Can Trust</SectionTitle>
              <Description>
                Our multi-layered security approach combines cutting-edge
                technology with proven cryptographic methods to ensure your vote
                remains private, secure, and tamper-proof.
              </Description>

              <SecurityList>
                {securityFeatures.map((feature, index) => (
                  <SecurityItem key={index}>
                    <SecurityIcon>{feature.icon}</SecurityIcon>
                    <SecurityText>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </SecurityText>
                  </SecurityItem>
                ))}
              </SecurityList>
            </SecurityTextContent>

            <div>
              <SecurityCard>
                <SecurityCardTitle>
                  <Shield size={32} />
                  Security Metrics
                </SecurityCardTitle>
                <MetricGrid>
                  <Metric>
                    <h4>99.99%</h4>
                    <p>Uptime Guarantee</p>
                  </Metric>
                  <Metric>
                    <h4>256-bit</h4>
                    <p>Encryption Level</p>
                  </Metric>
                  <Metric>
                    <h4>&lt;0.01%</h4>
                    <p>Fraud Rate</p>
                  </Metric>
                  <Metric>
                    <h4>24/7</h4>
                    <p>Security Monitoring</p>
                  </Metric>
                </MetricGrid>
              </SecurityCard>
            </div>
          </SecurityContent>
        </Container>
      </SecuritySection>

      {/* Footer */}
      <FooterSection>
        <Container>
          <FooterContent>
            <BrandSection>
              <Logo>
                <Vote size={32} color="#167eea" />
                <h3>VoteSecure</h3>
              </Logo>
              <BrandDescription>
                Empowering democracy through secure, transparent, and ML-powered
                voting technology. Your voice matters, and we ensure it's heard
                safely.
              </BrandDescription>
              <SocialLinks>
                <SocialLink href="#" aria-label="Twitter">
                  <Twitter size={20} />
                </SocialLink>
                <SocialLink href="#" aria-label="Github">
                  <Github size={20} />
                </SocialLink>
                <SocialLink href="#" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </SocialLink>
                <SocialLink href="#" aria-label="Email">
                  <Mail size={20} />
                </SocialLink>
              </SocialLinks>
            </BrandSection>

            <FooterColumn>
              <ColumnTitle>Product</ColumnTitle>
              <FooterLinks>
                <li>
                  <FooterLink href="#features">Features</FooterLink>
                </li>
                <li>
                  <FooterLink href="#security">Security</FooterLink>
                </li>
                <li>
                  <FooterLink href="#how-it-works">How It Works</FooterLink>
                </li>
                <li>
                  <FooterLink onClick={onGetStarted}>Get Started</FooterLink>
                </li>
              </FooterLinks>
            </FooterColumn>

            <FooterColumn>
              <ColumnTitle>Resources</ColumnTitle>
              <FooterLinks>
                <li>
                  <FooterLink href="#">Documentation</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">API Reference</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">Support</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">Blog</FooterLink>
                </li>
              </FooterLinks>
            </FooterColumn>

            <FooterColumn>
              <ColumnTitle>Company</ColumnTitle>
              <FooterLinks>
                <li>
                  <FooterLink href="#">About Us</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">Careers</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">Contact</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">Partners</FooterLink>
                </li>
              </FooterLinks>
            </FooterColumn>
          </FooterContent>

          <FooterBottom>
            <Copyright>
              © {new Date().getFullYear()} VoteSecure. All rights reserved.
            </Copyright>
            <LegalLinks>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </LegalLinks>
          </FooterBottom>
        </Container>
      </FooterSection>
    </>
  );
};

export default Landing;
