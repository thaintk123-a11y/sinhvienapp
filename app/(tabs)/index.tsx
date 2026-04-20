import React, { useState } from 'react';
import { Image, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Giả sử file awards.tsx nằm cùng thư mục hoặc cha của app/(tabs)
// Ông điều chỉnh đường dẫn import này cho đúng với vị trí thực tế của file awards.tsx nhé
import { getAwardStatus } from './awards';

export default function ProfileScreen() {
  // Trạng thái điều khiển việc hiển thị Modal (Bảng vinh danh)
  const [modalVisible, setModalVisible] = useState(false);
  
  // 1. TỰ ĐỘNG NHẬN DIỆN: Thay vì dùng userData cứng, ta gọi dữ liệu từ awards.tsx
  // Ở đây mình ví dụ lấy MSSV "240484" của ông để hệ thống tự tìm kiếm thông tin
  const userAwardInfo = getAwardStatus("240484");

  // Trường hợp không tìm thấy sinh viên trong hệ thống
  if (!userAwardInfo) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Không tìm thấy dữ liệu sinh viên.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
        
        <Text style={styles.sectionTitle}>THÔNG TIN CÁ NHÂN</Text>

        {/* --- CHỨC NĂNG CHÍNH: Bấm vào mục này để hiện Modal --- */}
        <TouchableOpacity 
          style={styles.menuItem} 
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Hồ sơ học tập</Text>
            <Text style={styles.menuSubtitle}>Chứng chỉ, Bảng điểm, Khen thưởng</Text>
          </View>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* --- MODAL VINH DANH --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            <View style={styles.modalHeader}>
              <View style={styles.headerLeft}>
                 {/* SỬA LẠI: Dùng Logo TBD thay cho miniAvatar */}
                 <Image 
                    source={require('../../assets/images/logo-tbd.png')} 
                    style={styles.tbdLogo}
                    resizeMode="contain"
                 />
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

              {/* Thẻ GPA hiển thị dữ liệu tự động nhận diện từ awards.tsx */}
              <View style={[styles.gpaCard, { borderLeftColor: userAwardInfo.border }]}>
                <View style={styles.gpaInfo}>
                  <Text style={styles.cardLabel}>GPA Hiện Tại</Text>
                  <Text style={styles.gpaValue}>{userAwardInfo.gpa.toFixed(2)}</Text>
                </View>
                <View style={styles.vLine} />
                <View style={styles.rankInfo}>
                  <Text style={styles.cardLabel}>Xếp loại</Text>
                  <Text style={[styles.rankText, {color: userAwardInfo.border}]}>{userAwardInfo.rank}</Text>
                </View>
              </View>
              
              <Text style={styles.footerNote}>
                Chúc mừng {userAwardInfo.name} đã hoàn thành xuất sắc kỳ học với sự nỗ lực không ngừng nghỉ!
              </Text>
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
  menuItem: { 
    backgroundColor: 'white', padding: 18, borderRadius: 16, 
    flexDirection: 'row', alignItems: 'center', marginBottom: 12, elevation: 1 
  },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: 'bold', color: '#2B3674' },
  menuSubtitle: { fontSize: 11, color: '#A3AED0' },
  arrow: { color: '#A3AED0', fontSize: 18 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalContent: { 
    backgroundColor: 'white', borderTopLeftRadius: 32, borderTopRightRadius: 32, 
    padding: 25, minHeight: '65%' 
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 35 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  tbdLogo: { width: 35, height: 35 },
  academicLabel: { marginLeft: 10, fontSize: 14, fontWeight: 'bold', color: '#1A5699' },
  closeIcon: { fontSize: 20, color: '#A3AED0' },

  rewardBody: { alignItems: 'flex-start' },
  blueLabel: { fontSize: 11, fontWeight: 'bold', color: '#1A5699', letterSpacing: 1, marginBottom: 8 },
  mainTitle: { fontSize: 40, fontWeight: 'bold', color: '#1A5699' },
  subTitle: { fontSize: 32, fontWeight: 'bold', color: '#B45309', marginBottom: 35 },

  gpaCard: { 
    flexDirection: 'row', backgroundColor: 'white', borderRadius: 24, 
    padding: 24, width: '100%', elevation: 4,
    borderLeftWidth: 5, 
  },
  gpaInfo: { flex: 1, alignItems: 'center' },
  rankInfo: { flex: 1, alignItems: 'center' },
  vLine: { width: 1, height: '70%', backgroundColor: '#E9EDF7', alignSelf: 'center' },
  cardLabel: { fontSize: 11, color: '#707EAE', marginBottom: 5 },
  gpaValue: { fontSize: 36, fontWeight: 'bold', color: '#1A5699' },
  rankText: { fontSize: 16, fontWeight: 'bold' },
  footerNote: { marginTop: 25, color: '#707EAE', fontSize: 13, lineHeight: 20 }
});