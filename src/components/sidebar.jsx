import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Vote,
  BarChart3,
  AlertTriangle,
  Settings,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Users,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/authContext";

const SidebarContainer = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: ${(props) => (props.$collapsed ? "80px" : "280px")};
  background: linear-gradient(180deg, #167eea 0%, #164ba2 100%);
  transition: width 0.3s ease;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    width: ${(props) => (props.$mobileOpen ? "280px" : "0")};
    transform: translateX(${(props) => (props.$mobileOpen ? "0" : "-100%")});
  }
`;

const SidebarHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 80px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
  font-weight: 700;
  font-size: ${(props) => (props.$collapsed ? "0" : "1.25rem")};
  opacity: ${(props) => (props.$collapsed ? "0" : "1")};
  transition: all 0.3s ease;
  overflow: hidden;
  white-space: nowrap;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #167eea 0%, #164ba2 100%);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const CollapseButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  position: fixed;
  top: 1rem;
  left: 1rem;
  z-index: 1001;
  background: #1e293b;
  border: none;
  color: white;
  width: 48px;
  height: 48px;
  border-radius: 0.5rem;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    display: flex;
  }
`;

const NavSection = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
`;

const SectionLabel = styled.div`
  padding: 1rem 1.5rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: ${(props) => (props.$collapsed ? "none" : "block")};
`;

const NavItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: ${(props) =>
    props.$collapsed ? "0.875rem 1.5rem" : "0.875rem 1.5rem"};
  background: ${(props) =>
    props.$active ? "rgba(255, 255, 255, 0.1)" : "transparent"};
  border: none;
  border-left: 3px solid
    ${(props) => (props.$active ? "#667eea" : "transparent")};
  color: ${(props) => (props.$active ? "white" : "rgba(255, 255, 255, 0.7)")};
  font-size: 0.875rem;
  font-weight: ${(props) => (props.$active ? "600" : "500")};
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
  position: relative;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }

  span {
    display: ${(props) => (props.$collapsed ? "none" : "block")};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const Badge = styled.span`
  margin-left: auto;
  padding: 0.125rem 0.5rem;
  background: #ef4444;
  color: white;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  display: ${(props) => (props.$collapsed ? "none" : "block")};
`;

const UserSection = styled.div`
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const UserProfile = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 0.5rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 0.5rem;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgb(179, 184, 209) 0%,
    rgb(161, 143, 179) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-weight: 600;
  font-size: 1rem;
`;

const UserInfo = styled.div`
  flex: 1;
  text-align: left;
  display: ${(props) => (props.$collapsed ? "none" : "block")};

  p {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.6);
    text-transform: capitalize;
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: rgba(233, 28, 28, 0.83);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 0.5rem;
  color: rgb(222, 211, 211);
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    border-color: rgba(239, 68, 68, 0.5);
  }

  span {
    display: ${(props) => (props.$collapsed ? "none" : "inline")};
  }
`;

const Overlay = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: ${(props) => (props.$show ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
`;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, userRole, handleLogout } = useAuth();

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  // Define navigation items based on user role
  const getNavigationItems = () => {
    const isAdmin = userRole === "admin";

    if (isAdmin) {
      return [
        {
          section: "Main",
          items: [
            { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
          ],
        },
        {
          section: "Elections",
          items: [
            { icon: FileText, label: "Manage Elections", path: "/elections" },
            { icon: BarChart3, label: "Results & Analytics", path: "/results" },
          ],
        },
        {
          section: "Security",
          items: [
            {
              icon: AlertTriangle,
              label: "Fraud Detection",
              path: "/fraud-detection",
            },
            { icon: Shield, label: "Audit Logs", path: "/audit-logs" },
          ],
        },
        {
          section: "Settings",
          items: [
            { icon: User, label: "Profile", path: "/profile" },
            { icon: Settings, label: "Settings", path: "/settings" },
          ],
        },
      ];
    }

    // Voter navigation
    return [
      {
        section: "Main",
        items: [{ icon: Vote, label: "Cast Your Vote", path: "/vote" }],
      },
      {
        section: "Account",
        items: [
          { icon: User, label: "My Profile", path: "/profile" },
          { icon: BarChart3, label: "View Results", path: "/results" },
        ],
      },
    ];
  };

  if (!currentUser) return null;

  return (
    <>
      <MobileToggle onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </MobileToggle>

      <Overlay $show={mobileOpen} onClick={() => setMobileOpen(false)} />

      <SidebarContainer $collapsed={collapsed} $mobileOpen={mobileOpen}>
        <SidebarHeader>
          <Logo $collapsed={collapsed}>
            <LogoIcon>
              <Shield size={24} color="white" />
            </LogoIcon>
            VoteSecure
          </Logo>
          <CollapseButton onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </CollapseButton>
        </SidebarHeader>

        <NavSection>
          {getNavigationItems().map((section, idx) => (
            <div key={idx}>
              <SectionLabel $collapsed={collapsed}>
                {section.section}
              </SectionLabel>
              {section.items.map((item, itemIdx) => (
                <NavItem
                  key={itemIdx}
                  $active={isActive(item.path)}
                  $collapsed={collapsed}
                  onClick={() => handleNavigation(item.path)}
                >
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge $collapsed={collapsed}>{item.badge}</Badge>
                  )}
                </NavItem>
              ))}
            </div>
          ))}
        </NavSection>

        <UserSection>
          <UserProfile
            onClick={() => handleNavigation("/profile")}
            $collapsed={collapsed}
          >
            <Avatar>
              {currentUser?.full_name?.charAt(0).toUpperCase() || "U"}
            </Avatar>
            <UserInfo $collapsed={collapsed}>
              <p>{currentUser?.full_name || "User"}</p>
              <span>{userRole || "voter"}</span>
            </UserInfo>
          </UserProfile>

          <LogoutButton onClick={handleLogout} $collapsed={collapsed}>
            <LogOut size={18} />
            <span>Logout</span>
          </LogoutButton>
        </UserSection>
      </SidebarContainer>
    </>
  );
};

export default Sidebar;
