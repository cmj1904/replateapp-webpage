import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { FaBars, FaTimes } from 'react-icons/fa';
import { IoLogoApple } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';
import appIcon from '../assets/app-images/app-icon.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/#features', label: 'Features', isAnchor: true },
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
];

export default function Layout() {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <AppBar position="fixed" elevation={0}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ py: 1 }}>
            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src={appIcon} alt="Replate" style={{ width: 40, height: 40, borderRadius: 10 }} />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: 'white',
                  display: { xs: 'none', sm: 'block' },
                }}
              >
                Replate
              </Typography>
            </Link>

            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                {navLinks.map((link) =>
                  link.isAnchor ? (
                    <Typography
                      key={link.to}
                      component="a"
                      href={link.to}
                      sx={{
                        color: 'text.secondary',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'color 0.2s',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {link.label}
                    </Typography>
                  ) : (
                    <Typography
                      key={link.to}
                      component={Link}
                      to={link.to}
                      sx={{
                        color: location.pathname === link.to ? 'primary.main' : 'text.secondary',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'color 0.2s',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {link.label}
                    </Typography>
                  )
                )}
                <Button
                  variant="contained"
                  color="primary"
                  href="https://apps.apple.com/app/replate"
                  target="_blank"
                  startIcon={<IoLogoApple size={18} />}
                  sx={{ ml: 2 }}
                >
                  Download
                </Button>
              </Box>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                onClick={() => setMobileMenuOpen(true)}
                sx={{ color: 'text.secondary' }}
              >
                <FaBars />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: 'background.paper',
              borderLeft: '1px solid rgba(255,255,255,0.1)',
            },
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <img src={appIcon} alt="Replate" style={{ width: 32, height: 32, borderRadius: 8 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
                Replate
              </Typography>
            </Box>
            <IconButton onClick={() => setMobileMenuOpen(false)} sx={{ color: 'text.secondary' }}>
              <FaTimes />
            </IconButton>
          </Box>

          <List>
            {navLinks.map((link) => (
              <ListItem key={link.to} disablePadding>
                <ListItemButton
                  component={link.isAnchor ? 'a' : Link}
                  href={link.isAnchor ? link.to : undefined}
                  to={!link.isAnchor ? link.to : undefined}
                  onClick={handleNavClick}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    color: location.pathname === link.to ? 'primary.main' : 'text.secondary',
                    backgroundColor: location.pathname === link.to ? 'rgba(244, 162, 54, 0.1)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.05)',
                    },
                  }}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            href="https://apps.apple.com/app/replate"
            target="_blank"
            startIcon={<IoLogoApple size={18} />}
            sx={{ mt: 2 }}
          >
            Download App
          </Button>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flex: 1, pt: { xs: 8, sm: 10 } }}>
        <Outlet />
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          backgroundColor: 'rgba(10, 10, 15, 0.9)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 6 } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 3,
            }}
          >
            {/* Logo & Description */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <img src={appIcon} alt="Replate" style={{ width: 32, height: 32, borderRadius: 8 }} />
              <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
                Replate
              </Typography>
            </Box>

            {/* Links */}
            <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Typography
                component={Link}
                to="/terms"
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Terms of Service
              </Typography>
              <Typography
                component={Link}
                to="/privacy"
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Privacy Policy
              </Typography>
              <Typography
                component="a"
                href="mailto:support@replateapp.com"
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <MdEmail /> Contact
              </Typography>
            </Box>

            {/* Copyright */}
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              © {new Date().getFullYear()} Replate. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
