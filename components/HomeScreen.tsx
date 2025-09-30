import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Image as ExpoImage } from 'expo-image';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchText, setSearchText] = useState('');
  const scrollViewRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Roltrap effect voor reviews
  useEffect(() => {
    let scrollPosition = 0;
    const cardWidth = 186; // 180px width + 6px margin
    const totalWidth = cardWidth * 5; // 5 cards
    
    const scroll = () => {
      if (scrollViewRef.current) {
        scrollPosition += 0.5; // Langzame, vloeiende beweging
        
        // Als we aan het einde zijn, reset naar begin
        if (scrollPosition >= totalWidth) {
          scrollPosition = 0;
        }
        
        scrollViewRef.current.scrollTo({ x: scrollPosition, animated: false });
      }
    };

    const interval = setInterval(scroll, 16); // 60fps voor vloeiende beweging
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return null;
      case 'aanbod':
        return null;
      case 'kaart':
        return null;
      case 'profiel':
        return null;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.pageContent}
      >
      {/* Logo links bovenin */}
      <View style={styles.logoContainer}>
        <ExpoImage
          source={require('../assets/images/Schermafbeelding 2025-09-29 183317.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </View>
      
      {/* Zoekbalk */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Zoeken..."
            placeholderTextColor="#888888"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      
      {/* Aanbod kopje */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Aanbod</Text>
      </View>
      
      {/* Swipeable Service Cards */}
      <ScrollView 
        horizontal 
        nestedScrollEnabled
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        style={styles.cardsContainer}
        contentContainerStyle={styles.cardsContent}
        decelerationRate="fast"
        snapToInterval={176}
        snapToAlignment="start"
        pagingEnabled={false}
        scrollEnabled={true}
      >
        {/* Basic Detail Card */}
        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.cardImage}>
            <ExpoImage
              source={require('../assets/images/dentrepair.webp')}
              style={styles.cardImageContent}
              contentFit="cover"
            />
          </View>
          <View style={styles.cardOverlay}>
            <Text style={styles.cardTitle}>BASIC DETAIL</Text>
            <View style={styles.arrowButton}>
              <Ionicons name="chevron-forward" size={16} color="#000000" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Showroom Interior Detail Card */}
        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.cardImage}>
            <ExpoImage
              source={require('../assets/images/Photography-Packages.webp')}
              style={styles.cardImageContent}
              contentFit="cover"
            />
          </View>
          <View style={styles.cardOverlay}>
            <Text style={styles.cardTitle}>SHOWROOM DETAIL</Text>
            <View style={styles.arrowButton}>
              <Ionicons name="chevron-forward" size={16} color="#000000" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Steamy Interior Detail Card */}
        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.cardImage}>
            <ExpoImage
              source={require('../assets/images/windowtinting.webp')}
              style={styles.cardImageContent}
              contentFit="cover"
            />
          </View>
          <View style={styles.cardOverlay}>
            <Text style={styles.cardTitle}>STEAMY DETAIL</Text>
            <View style={styles.arrowButton}>
              <Ionicons name="chevron-forward" size={16} color="#000000" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Premium Detail Card */}
        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.cardImage}>
            <ExpoImage
              source={require('../assets/images/ceramicService.webp')}
              style={styles.cardImageContent}
              contentFit="cover"
            />
          </View>
          <View style={styles.cardOverlay}>
            <Text style={styles.cardTitle}>PREMIUM DETAIL</Text>
            <View style={styles.arrowButton}>
              <Ionicons name="chevron-forward" size={16} color="#000000" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Luxury Detail Card */}
        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.cardImage}>
            <ExpoImage
              source={require('../assets/images/DeepwshService.webp')}
              style={styles.cardImageContent}
              contentFit="cover"
            />
          </View>
          <View style={styles.cardOverlay}>
            <Text style={styles.cardTitle}>LUXURY DETAIL</Text>
            <View style={styles.arrowButton}>
              <Ionicons name="chevron-forward" size={16} color="#000000" />
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
      
      {/* Reviews Sectie */}
      <View style={styles.reviewsContainer}>
        <View style={styles.reviewsHeader}>
          <Text style={styles.reviewsSubtitle}>Zie onze 3.674 reviews op</Text>
          <View style={styles.trustpilotContainer}>
            <Ionicons name="star" size={16} color="#BBBBBB" />
            <Text style={styles.trustpilotText}>Trustpilot</Text>
          </View>
        </View>
        <Text style={styles.reviewsTitle}>MEER DAN 120.000 TEVREDEN KLANTEN</Text>
        
        <ScrollView 
          ref={scrollViewRef}
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.reviewsScroll}
          contentContainerStyle={styles.reviewsContent}
          scrollEnabled={false}
        >
          {/* Eerste set cards voor naadloze roltrap */}
          {/* Review Card 1 */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>zeer klantvriendelijk</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Leandra van der Weel, 22 september</Text>
          </View>

          {/* Review Card 2 */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Ben zeer tevreden ik krijg mij...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>John Doe, 15 oktober</Text>
          </View>

          {/* Review Card 3 */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Alles is goed aangekomen d...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Sarah Smith, 8 november</Text>
          </View>

          {/* Review Card 4 */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Het blijft me verbazen hoe sn...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Mike Johnson, 3 december</Text>
          </View>

          {/* Review Card 5 */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star-outline" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Top!!!</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Emma Wilson, 1 januari</Text>
          </View>

          {/* Tweede set cards voor naadloze roltrap */}
          {/* Review Card 1 (duplicate) */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>zeer klantvriendelijk</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Leandra van der Weel, 22 september</Text>
          </View>

          {/* Review Card 2 (duplicate) */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Ben zeer tevreden ik krijg mij...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>John Doe, 15 oktober</Text>
          </View>

          {/* Review Card 3 (duplicate) */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Alles is goed aangekomen d...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Sarah Smith, 8 november</Text>
          </View>

          {/* Review Card 4 (duplicate) */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Het blijft me verbazen hoe sn...</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Mike Johnson, 3 december</Text>
          </View>

          {/* Review Card 5 (duplicate) */}
          <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.starsContainer}>
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star" size={16} color="#BBBBBB" />
                <Ionicons name="star-outline" size={16} color="#BBBBBB" />
              </View>
              <View style={styles.verifiedContainer}>
                <Ionicons name="checkmark-circle" size={14} color="#BBBBBB" />
                <Text style={styles.verifiedText}>Geverifieerd</Text>
              </View>
            </View>
            <Text style={styles.reviewTitle}>Top!!!</Text>
            <Text style={styles.reviewText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</Text>
            <Text style={styles.reviewerInfo}>Emma Wilson, 1 januari</Text>
          </View>
        </ScrollView>
        
        <Text style={styles.reviewsSummary}>
          Een score van <Text style={styles.boldText}>4.7</Text> uit 5 op basis van <Text style={styles.boldText}>3.674</Text> reviews. Onze reviews met 4 en 5 sterren.
        </Text>
      </View>
      
      {/* Video Resultaten Sectie */}
      <View style={styles.videosContainer}>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.videosContent}
          scrollEnabled={true}
          nestedScrollEnabled={false}
          directionalLockEnabled={true}
          decelerationRate="normal"
        >
          <View style={styles.videoCard}>
            <Video
              source={require('../assets/videos/video.mp4')}
              style={styles.video}
              resizeMode="cover"
              shouldPlay
              isLooping
              isMuted
              useNativeControls={false}
            />
          </View>
          <View style={styles.videoCard}>
            <Video
              source={require('../assets/videos/luxe.mp4')}
              style={styles.video}
              resizeMode="cover"
              shouldPlay
              isLooping
              isMuted
              useNativeControls={false}
            />
          </View>
        </ScrollView>
      </View>
      
      {/* Spacer voor extra scroll hoogte */}
      <View style={{ height: 800 }} />

      </ScrollView>

      {/* Content */}
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* Navigatiebalk */}
      <View style={styles.navBar}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'home' && styles.activeNavItem]} 
          onPress={() => setActiveTab('home')}
        >
          <Ionicons 
            name={activeTab === 'home' ? 'home' : 'home-outline'} 
            size={22} 
            color={activeTab === 'home' ? '#FFFFFF' : '#BBBBBB'} 
          />
          <Text style={[styles.navText, activeTab === 'home' && styles.activeNavText]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'aanbod' && styles.activeNavItem]} 
          onPress={() => setActiveTab('aanbod')}
        >
          <Ionicons 
            name={activeTab === 'aanbod' ? 'storefront' : 'storefront-outline'} 
            size={22} 
            color={activeTab === 'aanbod' ? '#FFFFFF' : '#BBBBBB'} 
          />
          <Text style={[styles.navText, activeTab === 'aanbod' && styles.activeNavText]}>Aanbod</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'kaart' && styles.activeNavItem]} 
          onPress={() => setActiveTab('kaart')}
        >
          <Ionicons 
            name={activeTab === 'kaart' ? 'map' : 'map-outline'} 
            size={22} 
            color={activeTab === 'kaart' ? '#FFFFFF' : '#BBBBBB'} 
          />
          <Text style={[styles.navText, activeTab === 'kaart' && styles.activeNavText]}>Kaart</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'profiel' && styles.activeNavItem]} 
          onPress={() => setActiveTab('profiel')}
        >
          <Ionicons 
            name={activeTab === 'profiel' ? 'person' : 'person-outline'} 
            size={22} 
            color={activeTab === 'profiel' ? '#FFFFFF' : '#BBBBBB'} 
          />
          <Text style={[styles.navText, activeTab === 'profiel' && styles.activeNavText]}>Profiel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  pageContent: {
    paddingBottom: 140, // ruimte boven de vaste nav bar
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 80,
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
  searchContainer: {
    position: 'absolute',
    top: 120,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  filterButton: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    position: 'absolute',
    top: 190,
    left: 20,
    right: 20,
    zIndex: 1,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cardsContainer: {
    position: 'absolute',
    top: 240,
    left: 0,
    right: 0,
    zIndex: 2,
    height: 180,
  },
  cardsContent: {
    paddingHorizontal: 20,
  },
  serviceCard: {
    width: 160,
    height: 160,
    marginRight: 16,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
  },
  cardImageContent: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  arrowButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.7,
  },
  navBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#000000',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 24,
    paddingBottom: 50,
    borderTopWidth: 0,
    height: 120,
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 60,
  },
  activeNavItem: {
    backgroundColor: '#333333',
  },
  navText: {
    fontSize: 10,
    color: '#BBBBBB',
    marginTop: 3,
    fontWeight: '500',
  },
  activeNavText: {
    color: '#FFFFFF',
  },
  // Reviews styling
  reviewsContainer: {
    position: 'absolute',
    top: 430,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#000000',
    zIndex: 1,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  reviewsSubtitle: {
    color: '#BBBBBB',
    fontSize: 14,
  },
  trustpilotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trustpilotText: {
    color: '#BBBBBB',
    fontSize: 14,
    marginLeft: 4,
  },
  reviewsTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  reviewsScroll: {
    marginBottom: 15,
  },
  reviewsContent: {
    paddingHorizontal: 10,
  },
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 10,
    marginRight: 6,
    width: 180,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  verifiedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    color: '#BBBBBB',
    fontSize: 12,
    marginLeft: 4,
  },
  reviewTitle: {
    color: '#333333',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  reviewText: {
    color: '#666666',
    fontSize: 10,
    lineHeight: 14,
    marginBottom: 6,
  },
  reviewerInfo: {
    color: '#999999',
    fontSize: 9,
  },
  reviewsSummary: {
    color: '#BBBBBB',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  boldText: {
    fontWeight: 'bold',
  },
  // Videos styling
  videosContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#000000',
  },
  videosContent: {
    paddingRight: 40,
    alignItems: 'flex-start',
    paddingLeft: 0,
  },
  videoCard: {
    width: 320,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#111111',
    marginRight: 12,
  },
  video: {
    width: '100%',
    height: '100%',
  },
});
