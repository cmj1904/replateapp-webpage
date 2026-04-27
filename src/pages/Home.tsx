import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { FaCheck, FaCamera, FaBook, FaCalendarAlt, FaBoxOpen, FaShoppingCart, FaChartBar } from 'react-icons/fa';
import { IoLogoApple, IoLogoGooglePlaystore } from 'react-icons/io5';

import scanImg from '../assets/app-images/IMG_SCAN-6.9.jpg';
import cookbookImg from '../assets/app-images/IMG_COOKBOOK-6.9.jpg';
import plannerImg from '../assets/app-images/IMG_MEALPLANNER-6.9.jpg';
import pantryImg from '../assets/app-images/IMG_PANTRY-6.9.jpg';
import shoppingImg from '../assets/app-images/IMG_SHOPPING_LIST-6.9.jpg';

const features = [
  {
    title: 'AI Dish Recognition',
    description: 'Take a photo of any dish and our AI instantly identifies it and generates a complete recipe.',
    icon: FaCamera,
  },
  {
    title: 'Recipe Cookbook',
    description: 'Save your favorite recipes to your personal cookbook. Organize with albums and access anytime.',
    icon: FaBook,
  },
  {
    title: 'Meal Planning',
    description: 'Plan your meals for the week with our intuitive calendar. Drag and drop to schedule.',
    icon: FaCalendarAlt,
  },
  {
    title: 'Smart Pantry',
    description: 'Track ingredients in your pantry and get recipe suggestions based on what you have.',
    icon: FaBoxOpen,
  },
  {
    title: 'Shopping Lists',
    description: 'Auto-generate shopping lists from recipes. Check off items as you shop.',
    icon: FaShoppingCart,
  },
  {
    title: 'Nutrition Tracking',
    description: 'Get detailed nutritional breakdowns for every recipe including calories and macros.',
    icon: FaChartBar,
  },
];

const showcaseFeatures = [
  {
    tag: 'AI-Powered',
    tagColor: '#F4A236',
    title: 'Snap & Discover Recipes',
    description: 'Simply take a photo of any dish — at a restaurant, from social media, or your friend\'s kitchen. Our AI instantly identifies the dish and generates a complete recipe.',
    bullets: ['Works with any cuisine or dish', 'Accurate ingredient detection', 'Full nutrition breakdown'],
    image: scanImg,
    imageAlt: 'AI dish scanning',
    reverse: false,
  },
  {
    tag: 'Your Collection',
    tagColor: '#fb923c',
    title: 'Personal Recipe Cookbook',
    description: 'Save every recipe you discover to your personal cookbook. Organize them into custom albums, mark favorites, and access them anytime — even offline.',
    bullets: ['Unlimited recipe storage', 'Custom albums & favorites', 'Import from Pinterest, TikTok & more'],
    image: cookbookImg,
    imageAlt: 'Recipe cookbook',
    reverse: true,
  },
  {
    tag: 'Plan Ahead',
    tagColor: '#22c55e',
    title: 'Weekly Meal Planner',
    description: 'Plan your entire week with our intuitive meal calendar. Drag and drop recipes to schedule breakfast, lunch, and dinner.',
    bullets: ['Drag & drop scheduling', 'Auto-generate shopping lists', 'Weekly overview at a glance'],
    image: plannerImg,
    imageAlt: 'Meal planner',
    reverse: false,
  },
  {
    tag: 'Smart Kitchen',
    tagColor: '#a855f7',
    title: 'Pantry Management',
    description: 'Keep track of what\'s in your kitchen. Add items by scanning barcodes or searching our database. Get recipe suggestions based on ingredients you have.',
    bullets: ['Barcode scanning', '"What can I make?" suggestions', 'Expiration tracking'],
    image: pantryImg,
    imageAlt: 'Pantry management',
    reverse: true,
  },
  {
    tag: 'Shop Smart',
    tagColor: '#eab308',
    title: 'Smart Shopping Lists',
    description: 'Auto-generate shopping lists from your meal plan or individual recipes. Check items off as you shop, and items automatically move to your pantry.',
    bullets: ['Auto-generated from recipes', 'Syncs to pantry automatically', 'Share with family members'],
    image: shoppingImg,
    imageAlt: 'Shopping list',
    reverse: false,
  },
];

export function Home() {
  return (
    <Box>
      <Helmet>
        <title>Replate - AI Recipe App | Snap a Photo, Get the Recipe</title>
        <meta name="description" content="Replate uses AI to identify any dish from a photo and instantly generates a complete recipe. Save your favorites, plan your meals, and manage your pantry. Download free for iOS." />
        <link rel="canonical" href="https://replateapp.com/" />
        <meta property="og:title" content="Replate - AI Recipe App | Snap a Photo, Get the Recipe" />
        <meta property="og:description" content="AI-powered recipe discovery from photos. Snap a photo of any dish and get the complete recipe instantly. Free for iOS." />
        <meta property="og:url" content="https://replateapp.com/" />
      </Helmet>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: { xs: 'auto', md: '80vh' },
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 6, md: 0 },
        }}
      >
        {/* Background Gradient Orbs */}
        <Box
          sx={{
            position: 'absolute',
            top: { xs: -50, md: 0 },
            right: { xs: -100, md: 0 },
            width: { xs: 200, sm: 300, md: 400 },
            height: { xs: 200, sm: 300, md: 400 },
            background: 'rgba(244, 162, 54, 0.15)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: { xs: -50, md: 0 },
            left: { xs: -100, md: 0 },
            width: { xs: 150, sm: 200, md: 300 },
            height: { xs: 150, sm: 200, md: 300 },
            background: 'rgba(232, 93, 4, 0.1)',
            borderRadius: '50%',
            filter: 'blur(60px)',
            zIndex: 0,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
            {/* Phone Mockup - First on mobile */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box
                  sx={{
                    width: { xs: 200, sm: 240, md: 280 },
                    background: 'linear-gradient(145deg, #2a2a3e 0%, #1a1a2e 100%)',
                    borderRadius: { xs: '32px', sm: '40px' },
                    p: { xs: 1, sm: 1.5 },
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(244, 162, 54, 0.1)',
                    animation: 'float 3s ease-in-out infinite',
                    '@keyframes float': {
                      '0%, 100%': { transform: 'translateY(0)' },
                      '50%': { transform: 'translateY(-10px)' },
                    },
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: { xs: '24px', sm: '32px' },
                      overflow: 'hidden',
                      backgroundColor: '#0f0f1a',
                    }}
                  >
                    <img src={scanImg} alt="Replate app" style={{ width: '100%', display: 'block' }} />
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Text Content */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
              <Chip
                label="AI-Powered Recipe Discovery"
                sx={{
                  mb: 2,
                  backgroundColor: 'rgba(244, 162, 54, 0.1)',
                  border: '1px solid rgba(244, 162, 54, 0.3)',
                  color: '#f7b85c',
                  fontWeight: 500,
                }}
              />

              <Typography
                variant="h1"
                sx={{
                  mb: 1,
                  background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Replate
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  mb: 3,
                  color: 'white',
                  fontWeight: 500,
                }}
              >
                Discover Recipes in a Snap
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  mb: 4,
                  fontSize: { xs: '1rem', sm: '1.125rem' },
                  maxWidth: 500,
                }}
              >
                Snap a photo of any dish and instantly discover the recipe.
                Powered by AI, Replate identifies dishes and provides detailed
                recipes, nutritional information, and personalized recommendations.
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  href="https://apps.apple.com/app/replate"
                  target="_blank"
                  startIcon={<IoLogoApple size={20} />}
                >
                  Download on App Store
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  disabled
                  startIcon={<IoLogoGooglePlaystore size={18} />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: 'text.secondary',
                    '&.Mui-disabled': {
                      borderColor: 'rgba(255,255,255,0.2)',
                      color: 'text.secondary',
                    },
                  }}
                >
                  Google Play - Coming Soon
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Grid Section */}
      <Box
        id="features"
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(to bottom, transparent, rgba(10,10,21,0.5))',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>
              Powerful{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Features
              </Box>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500, mx: 'auto' }}>
              Everything you need to discover, save, and cook amazing dishes
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {features.map((feature) => (
              <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={feature.title}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'rgba(244, 162, 54, 0.3)',
                      backgroundColor: 'rgba(244, 162, 54, 0.05)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: 'rgba(244, 162, 54, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <feature.icon style={{ fontSize: 24, color: '#F4A236' }} />
                    </Box>
                    <Typography variant="h6" sx={{ color: 'white', mb: 1, fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Feature Showcase Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
            <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>
              See It In{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Action
              </Box>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              A beautiful, intuitive interface designed for home cooks
            </Typography>
          </Box>

          {showcaseFeatures.map((feature) => (
            <Grid
              container
              spacing={{ xs: 4, md: 8 }}
              key={feature.title}
              sx={{
                mb: { xs: 8, md: 12 },
                alignItems: 'center',
                flexDirection: { xs: 'column', md: feature.reverse ? 'row-reverse' : 'row' },
              }}
            >
              {/* Phone Mockup */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Box
                    sx={{
                      width: { xs: 180, sm: 200, md: 240 },
                      background: 'linear-gradient(145deg, #2a2a3e 0%, #1a1a2e 100%)',
                      borderRadius: { xs: '28px', sm: '36px' },
                      p: { xs: 0.75, sm: 1 },
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <Box
                      sx={{
                        borderRadius: { xs: '22px', sm: '28px' },
                        overflow: 'hidden',
                        backgroundColor: '#0f0f1a',
                      }}
                    >
                      <img src={feature.image} alt={feature.imageAlt} style={{ width: '100%', display: 'block' }} />
                    </Box>
                  </Box>
                </Box>
              </Grid>

              {/* Text Content */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ textAlign: { xs: 'center', md: feature.reverse ? 'right' : 'left' } }}>
                  <Chip
                    label={feature.tag}
                    size="small"
                    sx={{
                      mb: 2,
                      backgroundColor: `${feature.tagColor}15`,
                      color: feature.tagColor,
                      fontWeight: 500,
                    }}
                  />
                  <Typography variant="h3" sx={{ color: 'white', mb: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
                    {feature.description}
                  </Typography>
                  <List dense sx={{ p: 0 }}>
                    {feature.bullets.map((bullet) => (
                      <ListItem
                        key={bullet}
                        sx={{
                          px: 0,
                          justifyContent: { xs: 'center', md: feature.reverse ? 'flex-end' : 'flex-start' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <FaCheck style={{ color: feature.tagColor, fontSize: 14 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={bullet}
                          sx={{ flex: 'none', '& .MuiListItemText-primary': { color: 'text.secondary', fontSize: '0.9rem' } }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Grid>
            </Grid>
          ))}
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(to bottom, transparent, rgba(10,10,21,1))',
        }}
      >
        <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
          <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>
            Ready to Start{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #E85D04 0%, #F4A236 50%, #f7b85c 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Cooking?
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Download Replate today and transform how you discover and cook amazing dishes.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              href="https://apps.apple.com/app/replate"
              target="_blank"
              startIcon={<IoLogoApple size={20} />}
            >
              Download on App Store
            </Button>
            <Button
              variant="outlined"
              size="large"
              disabled
              startIcon={<IoLogoGooglePlaystore size={18} />}
              sx={{
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'text.secondary',
                '&.Mui-disabled': {
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'text.secondary',
                },
              }}
            >
              Google Play - Coming Soon
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
