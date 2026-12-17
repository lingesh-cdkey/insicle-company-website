import React from 'react';
import {
  FiBarChart2,
  FiBookOpen,
  FiCpu,
  FiGlobe,
  FiHeadphones,
  FiLayers,
  FiLink,
  FiSmartphone,
  FiTrendingUp,
  FiUserCheck,
  FiUsers,
  FiBriefcase,
} from 'react-icons/fi';

const ICON_REGISTRY = {
  crm: FiBriefcase,
  hrm: FiUsers,
  helpdesk: FiHeadphones,
  accounting: FiBookOpen,
  web: FiGlobe,
  app: FiLayers,
  mobile: FiSmartphone,
  ai: FiCpu,
  bi: FiBarChart2,
  marketing: FiTrendingUp,
  integration: FiLink,
  recruitment: FiUserCheck,
};

export function SolutionIcon({ name, className = 'w-6 h-6' }) {
  const IconComponent = ICON_REGISTRY[name] || FiLayers;
  return <IconComponent className={className} aria-hidden="true" />;
}
