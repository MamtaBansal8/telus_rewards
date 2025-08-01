import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
} from 'react-native';

const { height } = Dimensions.get('window');

const HomePage: React.FC = () => {
  const [currentRewardsIndex, setCurrentRewardsIndex] = useState(0);
  const [currentTierIndex, setCurrentTierIndex] = useState(0);

  return (
    <View style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>TELUS REWARDS</Text>
          <Text style={styles.heroSubtitle}>Rewards that matter to you</Text>
          <Text style={[styles.heroSubtitle, { fontSize: 16, fontWeight: 'normal', marginTop: 20, paddingHorizontal: 20 }]}>
            Unlock a world of members-only perks and exclusive benefits that grow as you add more services.
          </Text>
          <TouchableOpacity style={[styles.heroButton, { marginTop: 20 }]}>
            <Text style={styles.heroButtonText}>Unlock your benefits</Text>
          </TouchableOpacity>
        </View>

        {/* Rewards Summary Section */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your Points Balance</Text>
            <Text style={styles.summaryValue}>5,000</Text>
            <Text style={styles.summaryLabel}>Available Points</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Recent Activity</Text>
            <Text style={styles.summaryValue}>+250</Text>
            <Text style={styles.summaryLabel}>Points Earned This Month</Text>
          </View>
        </View>

        {/* TELUS Rewards Section */}
        <View style={styles.rewardsSection}>
          <Text style={styles.rewardsTitle}>TELUS Rewards, curated for you</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.rewardsScroll}
            onScroll={(event) => {
              const contentOffset = event.nativeEvent.contentOffset.x;
              const viewSize = event.nativeEvent.layoutMeasurement.width;
              const newIndex = Math.round(contentOffset / viewSize);
              setCurrentRewardsIndex(newIndex);
            }}
            scrollEventThrottle={16}
            pagingEnabled
          >
            <View style={styles.rewardCard}>
              <Image source={require('../assets/telus_perks.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>My TELUS Perks</Text>
              <Text style={styles.rewardCardDescription}>
                Unlock TELUS-wide benefits like a free $40 Mobile Klinik screen protector service, complimentary MyPet care, and more – just by being with TELUS Rewards.
              </Text>
            </View>
            <View style={styles.rewardCard}>
              <Image source={require('../assets/partner_perks.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>My Partner Perks</Text>
              <Text style={styles.rewardCardDescription}>
                Enjoy partner perks, curated for TELUS Rewards members. Coming soon with our first partner, WestJet, bringing you exciting travel perks and more.
              </Text>
            </View>
            <View style={styles.rewardCard}>
              <Image source={require('../assets/rewards_catalogue.png')} style={styles.rewardImage} />
              <Text style={styles.rewardCardTitle}>Rewards Catalogue</Text>
              <Text style={styles.rewardCardDescription}>
                Redeem points for 150+ catalogue items, including contests entries, bill credits, gift cards and more, plus enjoy discounts from everyday brands.
              </Text>
            </View>
          </ScrollView>
          <View style={styles.paginationDots}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { backgroundColor: currentRewardsIndex === index ? '#4B286D' : '#E6E7E8' }
                ]}
              />
            ))}
          </View>
        </View>

        {/* Tiers Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Unlock Rewards</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.featuredScroll}
            onScroll={(event) => {
              const contentOffset = event.nativeEvent.contentOffset.x;
              const viewSize = event.nativeEvent.layoutMeasurement.width;
              const newIndex = Math.round(contentOffset / viewSize);
              setCurrentTierIndex(newIndex);
            }}
            scrollEventThrottle={16}
            pagingEnabled
          >
            {/* Silver Tier */}
            <View style={styles.tierCard}>
              <Image 
                source={require('../assets/Silver_Tier.png')}
                style={styles.tierIcon}
                resizeMode="contain"
              />
              <Text style={styles.tierName}>Silver tier</Text>
              <Text style={styles.tierServices}>1 TELUS Service</Text>
              <View style={styles.benefitsList}>
                <Text style={styles.benefitText}>• Receive over $150 in program value per year</Text>
                <Text style={styles.benefitText}>• 1 TELUS 1-day Roaming Pass</Text>
                <Text style={styles.benefitText}>• Complimentary Mobile Klinik screen protector service</Text>
              </View>
            </View>

            {/* Gold Tier */}
            <View style={styles.tierCard}>
              <Image 
                source={require('../assets/Gold_Tier.png')}
                style={styles.tierIcon}
                resizeMode="contain"
              />
              <Text style={styles.tierName}>Gold tier</Text>
              <Text style={styles.tierServices}>2 TELUS Services</Text>
              <View style={styles.benefitsList}>
                <Text style={styles.benefitText}>• Receive over $250 in program value per year</Text>
                <Text style={styles.benefitText}>• 2 TELUS 1-day Roaming Passes</Text>
                <Text style={styles.benefitText}>• Complimentary Mobile Klinik screen protector service and MyPet Vet Tech Consult</Text>
              </View>
            </View>

            {/* Platinum Tier */}
            <View style={styles.tierCard}>
              <Image 
                source={require('../assets/Platinum_Tier.png')}
                style={styles.tierIcon}
                resizeMode="contain"
              />
              <Text style={styles.tierName}>Platinum tier</Text>
              <Text style={styles.tierServices}>3 TELUS Services</Text>
              <View style={styles.benefitsList}>
                <Text style={styles.benefitText}>• Receive over $350 in program value per year</Text>
                <Text style={styles.benefitText}>• 4 TELUS 1-day Roaming Passes</Text>
                <Text style={styles.benefitText}>• Complimentary Mobile Klinik screen protector service and MyPet Vet Tech Consult</Text>
              </View>
            </View>

            {/* Diamond Tier */}
            <View style={styles.tierCard}>
              <Image 
                source={require('../assets/Diamond_Tier.png')}
                style={styles.tierIcon}
                resizeMode="contain"
              />
              <Text style={styles.tierName}>Diamond tier</Text>
              <Text style={styles.tierServices}>4+ TELUS Services</Text>
              <View style={styles.benefitsList}>
                <Text style={styles.benefitText}>• Receive over $600 in program value per year</Text>
                <Text style={styles.benefitText}>• 8 TELUS 1-day Roaming Passes</Text>
                <Text style={styles.benefitText}>• Complimentary Mobile Klinik screen protector service and MyPet Vet Tech Consult</Text>
              </View>
            </View>
          </ScrollView>
          <View style={styles.paginationDots}>
            {[0, 1, 2, 3].map((index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { backgroundColor: currentTierIndex === index ? '#4B286D' : '#E6E7E8' }
                ]}
              />
            ))}
          </View>
        </View>

        {/* Bottom CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Unlock your TELUS Rewards benefits today</Text>
          <Text style={styles.ctaSubtitle}>
            Enjoy rewards that matter to you, simply for being our valued customer.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Access your Rewards</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  heroSection: {
    backgroundColor: '#4B286D',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 36,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  heroButton: {
    backgroundColor: '#2B8000',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  heroButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  summarySection: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-between',
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    padding: 16,
    margin: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2B2C32',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4B286D',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6C6D75',
  },
  featuredSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2B2C32',
    marginBottom: 16,
  },
  featuredScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  featuredCard: {
    width: 200,
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    marginRight: 16,
    overflow: 'hidden',
  },
  cardImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#E6E7E8',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2B2C32',
    margin: 12,
  },
  cardPoints: {
    fontSize: 14,
    color: '#4B286D',
    fontWeight: '500',
    marginHorizontal: 12,
    marginBottom: 12,
  },
  rewardsSection: {
    padding: 16,
  },
  rewardsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4B286D',
    marginBottom: 16,
    textAlign: 'left',
  },
  rewardsScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  rewardCard: {
    width: Dimensions.get('window').width - 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginRight: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rewardImage: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  rewardCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4B286D',
    marginBottom: 8,
  },
  rewardCardDescription: {
    fontSize: 14,
    color: '#2B2C32',
    lineHeight: 20,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  tierCard: {
    width: Dimensions.get('window').width - 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginRight: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tierIcon: {
    width: 60,
    height: 60,
    marginBottom: 12,
    alignSelf: 'center',
  },
  tierName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4B286D',
    textAlign: 'center',
    marginBottom: 8,
  },
  tierServices: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2B2C32',
    textAlign: 'center',
    marginBottom: 16,
  },
  benefitsList: {
    gap: 8,
  },
  benefitText: {
    fontSize: 14,
    color: '#2B2C32',
    lineHeight: 20,
  },
  ctaSection: {
    backgroundColor: '#4B286D',
    padding: 32,
    alignItems: 'center',
    marginTop: 24,
  },
  ctaTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  ctaSubtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
  },
  ctaButtonText: {
    color: '#4B286D',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomePage;
