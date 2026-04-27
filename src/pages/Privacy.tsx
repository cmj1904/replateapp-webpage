import { Box, Container, Typography, Card, CardContent, Chip, Divider } from '@mui/material';
import { Helmet } from 'react-helmet-async';

const sections = [
  {
    title: '1. Information We Collect',
    subsections: [
      { title: 'Account Information:', list: ['Email address', 'Name (if provided)', 'Authentication data from Apple/Google Sign In'] },
      { title: 'Usage Data:', list: ['Photos you upload for dish recognition', 'Recipes you save and create', 'Meal plans and shopping lists', 'Pantry inventory', 'App usage analytics'] },
      { title: 'Device Information:', list: ['Device type and operating system', 'Unique device identifiers', 'IP address'] },
      { title: 'Location Data (optional):', list: ['Approximate location for restaurant detection', 'Only collected with your permission'] },
    ],
  },
  {
    title: '2. How We Use Your Information',
    content: 'We use your information to:',
    list: ['Provide dish recognition and recipe services', 'Maintain and improve the App', 'Process subscriptions and payments', 'Send service-related communications', 'Analyze usage to improve features', 'Detect and prevent fraud'],
  },
  {
    title: '3. AI Processing',
    content: 'Photos you upload are processed by AI services to identify dishes. This processing:',
    list: ['Occurs on secure servers', 'Is used solely for dish recognition', 'Is not used to train AI models on your personal photos', 'May be processed by third-party AI providers (OpenAI)'],
  },
  {
    title: '4. Data Sharing',
    content: 'We do not sell your personal information. We may share data with:',
    subsections: [
      { title: 'Service Providers:', list: ['Cloud hosting (Amazon Web Services)', 'Payment processing (Apple/RevenueCat)', 'AI services (OpenAI) for dish recognition', 'Analytics providers'] },
      { title: 'Legal Requirements:', list: ['When required by law', 'To protect our rights or safety'] },
    ],
  },
  {
    title: '5. Data Retention',
    content: 'We retain your data while your account is active. Upon account deletion:',
    list: ['Personal data is deleted within 30 days', 'Anonymous analytics may be retained', 'Backups are purged within 90 days'],
  },
  {
    title: '6. Data Security',
    content: 'We implement industry-standard security measures:',
    list: ['Encryption in transit (HTTPS/TLS)', 'Secure cloud infrastructure', 'Regular security assessments', 'Access controls and authentication'],
  },
  {
    title: '7. Your Rights',
    content: 'You have the right to:',
    list: ['Access your personal data', 'Correct inaccurate data', 'Delete your account and data', 'Export your data', 'Opt out of marketing communications'],
    extra: 'To exercise these rights, contact support@replateapp.com or use the in-app settings.',
  },
  {
    title: "8. Children's Privacy",
    content: 'Replate is not intended for children under 13. We do not knowingly collect data from children under 13. If you believe we have collected such data, contact us immediately.',
  },
  {
    title: '9. Third-Party Links',
    content: 'The App may contain links to third-party services. We are not responsible for their privacy practices.',
  },
  {
    title: '10. International Users',
    content: 'Your data may be processed in the United States. By using Replate, you consent to this transfer.',
  },
  {
    title: '11. California Privacy Rights',
    content: 'California residents have additional rights under CCPA:',
    list: ['Right to know what data is collected', 'Right to delete personal information', 'Right to opt out of data sales (we do not sell data)', 'Right to non-discrimination'],
  },
  {
    title: '12. Changes to This Policy',
    content: 'We may update this Privacy Policy periodically. We will notify you of significant changes through the App or email.',
  },
  {
    title: '13. Contact Us',
    content: 'For privacy questions or concerns:',
    email: 'support@replateapp.com',
    address: 'Replate\nCalifornia, United States',
  },
];

export function Privacy() {
  return (
    <Box sx={{ py: { xs: 4, md: 8 } }}>
      <Helmet>
        <title>Privacy Policy - Replate | How We Protect Your Data</title>
        <meta name="description" content="Learn how Replate protects your personal information. Read our privacy policy covering data collection, AI processing, data sharing, and your privacy rights." />
        <link rel="canonical" href="https://replateapp.com/privacy" />
        <meta property="og:title" content="Privacy Policy - Replate" />
        <meta property="og:description" content="Learn how Replate protects your personal information and handles your data." />
        <meta property="og:url" content="https://replateapp.com/privacy" />
      </Helmet>
      <Container maxWidth="md">
        <Chip
          label="Legal"
          sx={{
            mb: 2,
            backgroundColor: 'rgba(244, 162, 54, 0.1)',
            border: '1px solid rgba(244, 162, 54, 0.3)',
            color: '#f7b85c',
            fontWeight: 500,
          }}
        />

        <Typography variant="h1" sx={{ mb: 1, color: 'white' }}>
          Privacy{' '}
          <Box
            component="span"
            sx={{
              background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Policy
          </Box>
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
          Last Updated: April 16, 2026
        </Typography>

        <Card>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
              Replate ("we," "us," or "our") respects your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our mobile application ("App").
            </Typography>

            {sections.map((section, index) => (
              <Box key={section.title}>
                <Typography variant="h6" sx={{ color: 'white', mb: 2, fontWeight: 600 }}>
                  {section.title}
                </Typography>

                {section.content && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: section.list || section.subsections ? 2 : 0 }}>
                    {section.content}
                  </Typography>
                )}

                {section.list && (
                  <Box component="ul" sx={{ color: 'text.secondary', pl: 3, mb: 0 }}>
                    {section.list.map((item) => (
                      <Typography component="li" variant="body2" key={item} sx={{ mb: 0.5 }}>
                        {item}
                      </Typography>
                    ))}
                  </Box>
                )}

                {section.subsections && section.subsections.map((sub) => (
                  <Box key={sub.title} sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ color: 'white', fontWeight: 600, mb: 1 }}>
                      {sub.title}
                    </Typography>
                    <Box component="ul" sx={{ color: 'text.secondary', pl: 3, mb: 0 }}>
                      {sub.list.map((item) => (
                        <Typography component="li" variant="body2" key={item} sx={{ mb: 0.5 }}>
                          {item}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                ))}

                {section.extra && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
                    {section.extra}
                  </Typography>
                )}

                {section.email && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Email:{' '}
                      <Typography
                        component="a"
                        href={`mailto:${section.email}`}
                        sx={{
                          color: 'primary.main',
                          textDecoration: 'none',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {section.email}
                      </Typography>
                    </Typography>
                  </Box>
                )}

                {section.address && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, whiteSpace: 'pre-line' }}>
                    {section.address}
                  </Typography>
                )}

                {index < sections.length - 1 && <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.1)' }} />}
              </Box>
            ))}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
