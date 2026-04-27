import { Box, Container, Typography, Card, CardContent, Chip, Divider } from '@mui/material';
import { Helmet } from 'react-helmet-async';

const sections = [
  {
    title: '1. Description of Service',
    content: `Replate is a recipe discovery app that uses artificial intelligence to identify dishes from photos and provide recipes. Features include:`,
    list: ['AI-powered dish recognition from photos', 'Recipe generation and storage', 'Meal planning tools', 'Pantry management', 'Shopping lists'],
  },
  {
    title: '2. Account Registration',
    content: `To use Replate, you must create an account using:`,
    list: ['Email and password', 'Apple Sign In', 'Google Sign In'],
    extra: 'You are responsible for maintaining the security of your account credentials. You must be at least 13 years old to use Replate.',
  },
  {
    title: '3. Subscriptions and Payments',
    content: `Replate offers free and premium subscription tiers:`,
    subsections: [
      { title: 'Free Tier:', list: ['Limited monthly scans', 'Basic features'] },
      { title: 'Premium Subscription:', list: ['Unlimited scans', 'All features unlocked', 'Priority support'] },
    ],
    extra: "Subscriptions are billed through Apple App Store. You can manage or cancel your subscription in your App Store account settings. Refunds are handled according to Apple's refund policies.",
  },
  {
    title: '4. User Content',
    content: 'You retain ownership of photos you upload. By using Replate, you grant us a license to process your photos for dish recognition. We do not sell your photos or use them for purposes beyond providing our service.',
  },
  {
    title: '5. Acceptable Use',
    content: 'You agree not to:',
    list: ['Upload inappropriate, illegal, or harmful content', 'Attempt to reverse engineer the App', 'Use the App for any unlawful purpose', 'Interfere with the App\'s operation', 'Create multiple accounts to abuse free tier limits'],
  },
  {
    title: '6. AI-Generated Content',
    content: 'Recipes provided by Replate are AI-generated suggestions. While we strive for accuracy:',
    list: ['Recipes may contain errors', 'Nutritional information is estimated', 'Always verify ingredients for allergies', 'Use your judgment when cooking'],
    extra: 'We are not responsible for outcomes from following AI-generated recipes.',
  },
  {
    title: '7. Intellectual Property',
    content: 'The Replate App, including its design, features, and content (excluding user-uploaded photos), is owned by Replate and protected by intellectual property laws.',
  },
  {
    title: '8. Disclaimer of Warranties',
    content: 'Replate is provided "as is" without warranties of any kind. We do not guarantee:',
    list: ['Accuracy of dish recognition', 'Completeness of recipes', 'Uninterrupted service availability'],
  },
  {
    title: '9. Limitation of Liability',
    content: 'To the maximum extent permitted by law, Replate shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the App.',
  },
  {
    title: '10. Termination',
    content: 'We may suspend or terminate your account if you violate these Terms. You may delete your account at any time through the App settings.',
  },
  {
    title: '11. Changes to Terms',
    content: 'We may update these Terms periodically. Continued use after changes constitutes acceptance of the new Terms.',
  },
  {
    title: '12. Contact Us',
    content: 'Questions about these Terms? Contact us at:',
    email: 'support@replateapp.com',
  },
  {
    title: '13. Governing Law',
    content: 'These Terms are governed by the laws of the State of California, United States.',
  },
];

export function Terms() {
  return (
    <Box sx={{ py: { xs: 4, md: 8 } }}>
      <Helmet>
        <title>Terms of Service - Replate | User Agreement</title>
        <meta name="description" content="Read Replate's terms of service. Understand your rights and responsibilities when using our AI-powered recipe discovery app, including subscriptions, user content, and acceptable use." />
        <link rel="canonical" href="https://replateapp.com/terms" />
        <meta property="og:title" content="Terms of Service - Replate" />
        <meta property="og:description" content="Read Replate's terms of service and user agreement." />
        <meta property="og:url" content="https://replateapp.com/terms" />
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
          Terms of{' '}
          <Box
            component="span"
            sx={{
              background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Service
          </Box>
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
          Last Updated: April 16, 2026
        </Typography>

        <Card>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              Welcome to Replate! These Terms of Service ("Terms") govern your use of the Replate mobile application ("App") operated by Replate ("we," "us," or "our").
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
              By using Replate, you agree to these Terms. If you disagree, please do not use the App.
            </Typography>

            {sections.map((section, index) => (
              <Box key={section.title}>
                <Typography variant="h6" sx={{ color: 'white', mb: 2, fontWeight: 600 }}>
                  {section.title}
                </Typography>

                <Typography variant="body2" sx={{ color: 'text.secondary', mb: section.list || section.subsections ? 2 : 0 }}>
                  {section.content}
                </Typography>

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
