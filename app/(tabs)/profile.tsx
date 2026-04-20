import React, { useState } from 'react';
import { Modal, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getAwardStatus } from './awards';

export default function ProfileScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  
  // Lấy thông tin dựa trên MSSV của Duy
  const userAwardInfo = getAwardStatus("240484");

  if (!userAwardInfo) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Đang tải dữ liệu...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>THÔNG TIN CÁ NHÂN</Text>

        <TouchableOpacity style={styles.menuItem} onPress={() => setModalVisible(true)}>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Hồ sơ học tập</Text>
            <Text style={styles.menuSubtitle}>Chứng chỉ, Bảng điểm, Khen thưởng</Text>
          </View>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.headerLeft}>
                 <View style={styles.miniAvatar} />
                 <Text style={styles.academicLabel}>TBD University</Text>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.rewardBody}>
              <Text style={styles.blueLabel}>KHEN THƯỞNG</Text>
              <Text style={styles.mainTitle}>Vinh Danh</Text>
              <Text style={styles.subTitle}>Sự Nỗ Lực <Text style={{color: '#1A5699'}}>Của Bạn</Text></Text>

              <View style={[styles.gpaCard, { borderLeftColor: userAwardInfo.border }]}>
                <View style={styles.gpaInfo}>
                  <Text style={styles.cardLabel}>GPA Hiện Tại</Text>
                  <Text style={styles.gpaValue}>{userAwardInfo.gpa.toFixed(2)}</Text>
                </View>
                <View style={styles.vLine} />
                <View style={styles.rankInfo}>
                  <Text style={styles.cardLabel}>Xếp loại</Text>
                  <Text style={[styles.rankValue, {color: userAwardInfo.border}]}>{userAwardInfo.rank}</Text>
                </View>
              </View>
              <Text style={styles.footerNote}>Chúc mừng {userAwardInfo.name} đã nỗ lực hết mình!</Text>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  sectionTitle: { fontSize: 12, color: '#A3AED0', marginBottom: 15, fontWeight: 'bold' },
  menuItem: { backgroundColor: 'white', padding: 18, borderRadius: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: 'bold', color: '#2B3674' },
  menuSubtitle: { fontSize: 11, color: '#A3AED0' },
  arrow: { color: '#A3AED0', fontSize: 18 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 25, minHeight: '65%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 35 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  miniAvatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E9EDF7' },
  academicLabel: { marginLeft: 10, fontSize: 14, fontWeight: 'bold', color: '#1A5699' },
  closeIcon: { fontSize: 20, color: '#A3AED0' },
  rewardBody: { alignItems: 'flex-start' },
  blueLabel: { fontSize: 11, fontWeight: 'bold', color: '#1A5699', marginBottom: 8 },
  mainTitle: { fontSize: 40, fontWeight: 'bold', color: '#1A5699' },
  subTitle: { fontSize: 32, fontWeight: 'bold', color: '#B45309', marginBottom: 35 },
  gpaCard: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 24, padding: 24, width: '100%', borderLeftWidth: 5 },
  gpaInfo: { flex: 1, alignItems: 'center' },
  rankInfo: { flex: 1, alignItems: 'center' },
  vLine: { width: 1, height: '70%', backgroundColor: '#E9EDF7', alignSelf: 'center' },
  cardLabel: { fontSize: 11, color: '#707EAE', marginBottom: 5 },
  gpaValue: { fontSize: 36, fontWeight: 'bold', color: '#1A5699' },
  rankValue: { fontSize: 16, fontWeight: 'bold' },
  footerNote: { marginTop: 25, color: '#707EAE', fontSize: 13 }
});