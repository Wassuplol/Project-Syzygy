# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |

## Reporting a Vulnerability

**DO NOT CREATE AN ISSUE** to report a security problem. Instead, please send an email to `security@project-syzygy.org` with the details of the vulnerability.

### What to include in your report:

- A brief description of the vulnerability
- Steps to reproduce
- Affected versions (if known)
- Your contact information for follow-up questions

### Response Timeline:

- **Within 48 hours**: Acknowledgment of your report
- **Within 7 days**: Update on our assessment of the vulnerability
- **Within 30 days**: Expected timeline for fix release

### Security Updates:

We will notify users of security fixes via:
- GitHub Releases
- Changelog in the repository
- Discord announcements (if applicable)

## Security Best Practices

### For Users:
- Keep your bot token secure and never commit it to version control
- Regularly rotate your bot tokens
- Use role-based permissions appropriately
- Monitor your bot's activity logs
- Only invite the bot to trusted servers

### For Contributors:
- All code changes must go through code review
- Security-relevant changes require additional scrutiny
- Dependencies are regularly audited for known vulnerabilities
- Follow the principle of least privilege when implementing features

## Threat Model

Project Syzygy considers the following threat categories:

### High Priority:
- Token compromise leading to unauthorized Discord API access
- Data exfiltration of user information
- Privilege escalation by unauthorized users
- Denial of service through API abuse

### Medium Priority:
- Cache poisoning attacks
- Cross-server information leakage
- Rate limit bypass attempts

### Low Priority:
- Information disclosure through error messages (non-sensitive data)
- Timing attacks on non-critical operations

## Data Protection

### Data Minimization:
- User data is retained only as long as necessary for bot operation
- Messages are not stored beyond active moderation contexts
- User IDs are purged after 30 days of inactivity

### Encryption:
- All sensitive data is encrypted at rest
- Communication with Discord API uses TLS
- Optional end-to-end encryption for staff communication channels

## Audit Trail

All security-relevant actions are logged with:
- Timestamp
- User ID
- Action performed
- Result of action
- IP address (where applicable)

## Third-Party Dependencies

We maintain a security posture for our dependencies by:
- Regularly running `npm audit` or equivalent
- Monitoring security advisories
- Promptly updating dependencies with known vulnerabilities
- Minimizing the number of direct dependencies

## Contact

For security concerns, contact `security@project-syzygy.org`.
For general inquiries, open an issue in the repository.