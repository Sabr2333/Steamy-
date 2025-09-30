import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Image as ExpoImage } from 'expo-image';

const { width } = Dimensions.get('window');

interface LoginScreenProps {
  onAppleLogin?: () => void;
  onGoogleLogin?: () => void;
  onPhoneLogin?: () => void;
}

export default function LoginScreen({ 
  onAppleLogin, 
  onGoogleLogin, 
  onPhoneLogin 
}: LoginScreenProps) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Logo links bovenin */}
      <View style={styles.logoContainer}>
        <ExpoImage
          source={require('../assets/images/Schermafbeelding 2025-09-29 183317.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </View>
      
      {/* Welkomsttekst */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>Welkom</Text>
        <Text style={styles.welcomeSubtitle}>Log in of registreer om verder te gaan.</Text>
      </View>

      {/* Inlog opties */}
      <View style={styles.loginOptionsContainer}>
        {/* Apple Login */}
        <TouchableOpacity style={styles.appleButton} onPress={onAppleLogin}>
          <Text style={styles.appleIcon}></Text>
          <Text style={styles.appleButtonText}>Sign in with Apple</Text>
        </TouchableOpacity>

        {/* Google Login */}
        <TouchableOpacity style={styles.googleButton} onPress={onGoogleLogin}>
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.googleButtonText}>Doorgaan met Google</Text>
        </TouchableOpacity>

        {/* Telefoon Login */}
        <TouchableOpacity style={styles.phoneButton} onPress={onPhoneLogin}>
          <Text style={styles.phoneIcon}>📞</Text>
          <Text style={styles.phoneButtonText}>Doorgaan met telefoon</Text>
        </TouchableOpacity>
      </View>

      {/* Algemene voorwaarden */}
      <View style={styles.termsContainer}>
        <Text style={styles.termsText}>
          Door verder te gaan, ga je akkoord met onze{' '}
          <Text style={styles.linkText}>algemene voorwaarden</Text>
          {' '}en onze{' '}
          <Text style={styles.linkText}>privacyverklaring</Text>.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 1,
  },
  logo: {
    width: 80,
    height: 40,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FEFEFE',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  loginOptionsContainer: {
    width: '100%',
    maxWidth: 280,
    marginBottom: 40,
  },
  appleButton: {
    backgroundColor: '#FEFEFE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  appleIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  appleButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
  },
  googleButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 10,
  },
  googleButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  phoneButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  phoneIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  phoneButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
  },
  termsContainer: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  termsText: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },
});
