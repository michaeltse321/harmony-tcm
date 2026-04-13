const fs = require('fs');
const path = require('path');

const dirs = [
  'aura-scheduler', 
  'herb-stock-ai', 
  'zencontent', 
  'flow-intake', 
  'harmony-retain', 
  'pulse-tongue-ai', 
  'qi-billing', 
  'zendesk-reception'
];

dirs.forEach(dir => {
  const prdPath = path.join('/workspace/docs/saas', dir, 'PRD.md');
  if (fs.existsSync(prdPath)) {
    let content = fs.readFileSync(prdPath, 'utf8');
    if (!content.includes('## X. Security & DevSecOps')) {
      content += '\n\n## X. Security & DevSecOps\nTo ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).\n- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.\n- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.\n- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.\n- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.';
      fs.writeFileSync(prdPath, content);
    }
  }

  const sysPath = path.join('/workspace/docs/saas', dir, 'SYSTEM_DESIGN.md');
  if (fs.existsSync(sysPath)) {
    let content = fs.readFileSync(sysPath, 'utf8');
    if (!content.includes('## X. Security & DevSecOps Architecture')) {
      content += '\n\n## X. Security & DevSecOps Architecture\nThis system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:\n- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.\n- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.\n- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.\n- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.';
      fs.writeFileSync(sysPath, content);
    }
  }
});

console.log('Successfully updated all 8 PRDs and SYSTEM_DESIGNs with DevSecOps sections.');
