import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Modal, ScrollView, Vibration } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const defaultGames = [
    { id: '1', title: 'Resident Evil HD Remaster', focus: 'Survival Horror Origins', year: '2015', time: '11', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '2', title: 'Prince of Persia: The Sands of Time', focus: 'Platforming Puzzle', year: '2003', time: '9', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '3', title: "Assassin's Creed", focus: 'Stealth Action Origins', year: '2007', time: '15', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '4', title: 'Devil May Cry 3: Special Edition', focus: "Dante's Awakening Arc", year: '2005', time: '11', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '5', title: 'Devil May Cry', focus: "Dante's Awakening Arc", year: '2001', time: '9', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '6', title: 'Batman: Arkham Asylum', focus: 'Superhero Brawler Origins', year: '2009', time: '12', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '7', title: 'Prince of Persia: Warrior Within', focus: 'The Time Finale Arc', year: '2004', time: '12', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '8', title: 'Prince of Persia: The Two Thrones', focus: 'The Time Finale Arc', year: '2005', time: '10', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '9', title: 'Resident Evil 2 Remake', focus: 'The Raccoon City Arc', year: '2019', time: '9', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '10', title: 'Resident Evil 3 Remake', focus: 'The Raccoon City Arc', year: '2020', time: '6', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '11', title: 'Far Cry 3', focus: 'FPS Sandbox Break', year: '2012', time: '15', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '12', title: "Assassin's Creed II", focus: "Ezio's Prime Arc", year: '2009', time: '19', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '13', title: "Assassin's Creed: Brotherhood", focus: "Ezio's Prime Arc", year: '2010', time: '15', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '14', title: 'Batman: Arkham City', focus: 'The Arkham Fall Arc', year: '2011', time: '14', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '15', title: 'Batman: Arkham Knight', focus: 'The Arkham Fall Arc', year: '2015', time: '17', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '16', title: 'Resident Evil 4 Remake', focus: 'Action-Horror Masterpiece', year: '2023', time: '16', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '17', title: "Assassin's Creed: Revelations", focus: 'The Desmond Finale Arc', year: '2011', time: '12', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '18', title: "Assassin's Creed III Remastered", focus: 'The Desmond Finale Arc', year: '2019', time: '16', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '19', title: 'Devil May Cry 4: Special Edition', focus: 'Hack-and-Slash Break', year: '2015', time: '11', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '20', title: 'Far Cry 5', focus: 'Open-World Break', year: '2018', time: '18', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '21', title: 'Resident Evil 7: Biohazard', focus: 'The Winters Saga Arc', year: '2017', time: '9', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '22', title: 'Resident Evil Village', focus: 'The Winters Saga Arc', year: '2021', time: '10', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '23', title: "Assassin's Creed IV: Black Flag", focus: 'Pirate Adventure Break', year: '2013', time: '23', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '24', title: 'Devil May Cry 5', focus: 'Hack-and-Slash Finale', year: '2019', time: '11', status: 'unplayed', startDate: '', finishDate: '' },
    { id: '25', title: 'Far Cry 6', focus: 'The Grand Sandbox Finale', year: '2021', time: '23', status: 'unplayed', startDate: '', finishDate: '' },
  ];

  const [games, setGames] = useState(defaultGames);
  const [isReady, setIsReady] = useState(false);

  // --- STORAGE ENGINES ---
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem('@game_tracker_data');
        if (savedData !== null) {
          setGames(JSON.parse(savedData));
        }
      } catch (e) {
        console.log("Failed to load data.");
      } finally {
        setIsReady(true);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (isReady) {
      const saveData = async () => {
        try {
          await AsyncStorage.setItem('@game_tracker_data', JSON.stringify(games));
        } catch (e) {
          console.log("Failed to save data.");
        }
      };
      saveData();
    }
  }, [games, isReady]);

  // --- UI STATES ---
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [errorConfig, setErrorConfig] = useState({ visible: false, title: '', message: '' });
  
  const [editingId, setEditingId] = useState(null);
  const [gameToDelete, setGameToDelete] = useState(null);
  const [formData, setFormData] = useState({ title: '', focus: '', year: '', time: '', startDate: '', finishDate: '' });
  const [dateInput, setDateInput] = useState('');
  const [pendingStatus, setPendingStatus] = useState('');

  // --- CORE LOGIC ---
  const getTodayDate = () => new Date().toISOString().split('T')[0];

  const showError = (title, message) => {
    setErrorConfig({ visible: true, title, message });
    Vibration.vibrate([0, 50, 50, 50]); 
  };

  const isValidDate = (dateString) => {
    if (dateString.length !== 10) return false;
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false;
    const [year, month, day] = dateString.split('-').map(Number);
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return false;
    return true;
  };

  const calculateDays = (start, end) => {
    if (!start || !end || !isValidDate(start) || !isValidDate(end)) return null;
    const s = new Date(start);
    const e = new Date(end);
    const diffTime = Math.abs(e - s);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 1 : diffDays; 
  };

  const handleYearChange = (text) => setFormData({ ...formData, year: text.replace(/[^0-9]/g, '').substring(0, 4) });
  const handleTimeChange = (text) => setFormData({ ...formData, time: text.replace(/[^0-9]/g, '') });

  const formatSmartDate = (text) => {
    let cleaned = text.replace(/[^0-9]/g, '');
    if (cleaned.length > 8) cleaned = cleaned.substring(0, 8);
    let formatted = cleaned;
    if (cleaned.length > 4) formatted = cleaned.substring(0, 4) + '-' + cleaned.substring(4);
    if (cleaned.length > 6) formatted = formatted.substring(0, 7) + '-' + cleaned.substring(6);
    return formatted;
  };

  const showToast = () => {
    setToastVisible(true);
    setTimeout(() => { setToastVisible(false); }, 2000);
  };

  // --- MODAL ACTIONS ---
  const openNewGameModal = () => {
    setEditingId(null);
    setFormData({ title: '', focus: '', year: '', time: '', startDate: '', finishDate: '' });
    setModalVisible(true);
  };

  const openEditModal = (game) => {
    setEditingId(game.id);
    setFormData({ title: game.title, focus: game.focus, year: game.year, time: game.time, startDate: game.startDate || '', finishDate: game.finishDate || '' });
    setModalVisible(true);
  };

  const saveGame = () => {
    if (!formData.title.trim() || !formData.focus.trim() || !formData.year || !formData.time) {
      return showError("SYSTEM HALT", "All core parameters (Title, Category, Year, Time) must be populated.");
    }
    const yearNum = parseInt(formData.year, 10);
    if (yearNum < 1950 || yearNum > 2100) return showError("CHRONOLOGY ERROR", "Release year must be a valid epoch between 1950 and 2100.");
    if (parseInt(formData.time, 10) > 1000) return showError("CAPACITY EXCEEDED", "Maximum logged playtime cannot exceed 1000 hours.");

    if (formData.startDate && formData.startDate.length > 0) {
      if (!isValidDate(formData.startDate)) return showError("FORMAT ERROR", "Start date is structurally invalid or does not exist on the calendar.");
      const startYear = parseInt(formData.startDate.substring(0, 4), 10);
      if (startYear < yearNum) return showError("TIMELINE ERROR", "Start date cannot occur before the game's Release Year.");
      if (startYear > 2100) return showError("TIMELINE ERROR", "Dates cannot exceed the year 2100.");
    }
    
    if (formData.finishDate && formData.finishDate.length > 0) {
      if (!isValidDate(formData.finishDate)) return showError("FORMAT ERROR", "Finish date is structurally invalid or does not exist on the calendar.");
      const finishYear = parseInt(formData.finishDate.substring(0, 4), 10);
      if (finishYear < yearNum) return showError("TIMELINE ERROR", "Finish date cannot occur before the game's Release Year.");
      if (finishYear > 2100) return showError("TIMELINE ERROR", "Dates cannot exceed the year 2100.");
    }

    if (formData.startDate && formData.finishDate && isValidDate(formData.startDate) && isValidDate(formData.finishDate)) {
      if (new Date(formData.finishDate) < new Date(formData.startDate)) {
        return showError("PARADOX DETECTED", "Finish date cannot mathematically occur before the Start date.");
      }
    }
    
    let derivedStatus = 'unplayed';
    if (formData.startDate && isValidDate(formData.startDate)) derivedStatus = 'playing';
    if (formData.startDate && formData.finishDate && isValidDate(formData.startDate) && isValidDate(formData.finishDate)) derivedStatus = 'finished';

    if (editingId) {
      setGames(games.map(game => (game.id === editingId ? { ...game, ...formData, status: derivedStatus } : game)));
    } else {
      setGames([...games, { ...formData, id: Date.now().toString(), status: derivedStatus }]);
    }
    setModalVisible(false);
  };

  const openStatusModal = (game, action) => {
    setEditingId(game.id);
    setPendingStatus(action);
    setDateInput(getTodayDate());
    setStatusModalVisible(true);
  };

  const confirmStatus = () => {
    if (!isValidDate(dateInput)) return showError("FORMAT ERROR", "The entered date does not exist on the calendar.");
    const gameToUpdate = games.find(g => g.id === editingId);
    const inputYear = parseInt(dateInput.substring(0, 4), 10);
    const releaseYear = parseInt(gameToUpdate.year, 10);

    if (inputYear < releaseYear) return showError("TIMELINE ERROR", "Logged date cannot occur before the game's Release Year.");
    if (inputYear > 2100) return showError("TIMELINE ERROR", "Logged date cannot exceed the year 2100.");

    if (pendingStatus === 'finished' && gameToUpdate.startDate) {
      if (new Date(dateInput) < new Date(gameToUpdate.startDate)) {
        return showError("PARADOX DETECTED", "Finish date cannot occur before the recorded Start date.");
      }
    }

    setGames(games.map(game => {
      if (game.id === editingId) {
        if (pendingStatus === 'playing') return { ...game, status: 'playing', startDate: dateInput };
        if (pendingStatus === 'finished') return { ...game, status: 'finished', finishDate: dateInput };
      }
      return game;
    }));
    setStatusModalVisible(false);
  };

  const revertFinish = (id) => {
    Vibration.vibrate(100); 
    setGames(games.map(game => {
      if (game.id === id) {
        return { ...game, status: 'playing', finishDate: '' };
      }
      return game;
    }));
  };

  const confirmDeleteAction = (game) => {
    setGameToDelete(game);
    setDeleteModalVisible(true);
  };

  const executeDelete = () => {
    setGames(games.filter(game => game.id !== gameToDelete.id));
    setDeleteModalVisible(false);
    setGameToDelete(null);
  };

  const moveUp = (index) => {
    if (index === 0) return;
    const newGames = [...games];
    [newGames[index - 1], newGames[index]] = [newGames[index], newGames[index - 1]];
    setGames(newGames);
  };
  
  const moveDown = (index) => {
    if (index === games.length - 1) return;
    const newGames = [...games];
    [newGames[index + 1], newGames[index]] = [newGames[index], newGames[index + 1]];
    setGames(newGames);
  };

  if (!isReady) return <View style={styles.container} />; // Blank screen while loading local storage

  // --- RENDERING ---
  const renderErrorOverlay = () => {
    if (!errorConfig.visible) return null;
    return (
      <View style={styles.errorOverlay}>
        <View style={styles.errorBox}>
          <Text style={styles.errorHeader}>{errorConfig.title}</Text>
          <Text style={styles.errorText}>{errorConfig.message}</Text>
          <TouchableOpacity style={styles.errorBtn} onPress={() => setErrorConfig({ ...errorConfig, visible: false })}>
            <Text style={styles.errorBtnText}>ACKNOWLEDGE</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFooter = () => (
    <View style={styles.footerContainer}>
      <Text style={styles.footerTitle}>DEVELOPED BY</Text>
      <Text style={styles.footerName}>Mustaq Hasnat Tamim</Text>
      <Text style={styles.footerDetail}>Mail: mustaqhasnattamim13@gmail.com</Text>
      <Text style={styles.footerDetail}>Dept. of Environmental Science and Geography</Text>
      <Text style={styles.footerDetail}>Islamic University, Bangladesh</Text>
    </View>
  );

  const renderGame = ({ item, index }) => {
    const calculatedDays = calculateDays(item.startDate, item.finishDate);
    let cardBorderColor = '#2A2E45';
    if (item.status === 'playing') cardBorderColor = '#00E5FF';
    if (item.status === 'finished') cardBorderColor = '#B000FF';

    return (
      <View style={[styles.gameCard, { borderLeftColor: cardBorderColor }]}>
        <View style={styles.cardHeader}>
          <Text style={styles.gameTitle}>{index + 1}. {item.title}</Text>
          <View style={styles.actionGroup}>
            <TouchableOpacity onPress={() => moveUp(index)} style={[styles.iconBtn, styles.btnMove]}><Text style={styles.iconText}>UP</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => moveDown(index)} style={[styles.iconBtn, styles.btnMove]}><Text style={styles.iconText}>DN</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => openEditModal(item)} style={[styles.iconBtn, styles.btnEdit]}><Text style={styles.iconTextDark}>EDIT</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => confirmDeleteAction(item)} style={[styles.iconBtn, styles.btnDelete]}><Text style={styles.iconText}>DEL</Text></TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.metaRow}>
          {item.focus ? <View style={styles.tag}><Text style={styles.tagText}>{item.focus}</Text></View> : null}
          {item.year ? <View style={styles.tag}><Text style={styles.tagText}>📅 {item.year}</Text></View> : null}
          {item.time ? <View style={styles.tag}><Text style={styles.tagText}>⏱ {item.time} HR</Text></View> : null}
        </View>
        
        {(item.startDate || item.finishDate) && (
          <View style={styles.dateBox}>
            <View style={styles.dateColumn}>
              <Text style={styles.dateLabel}>STARTED</Text>
              <Text style={styles.dateValue}>{item.startDate || '--'}</Text>
            </View>
            <View style={styles.dateColumn}>
              <Text style={styles.dateLabel}>FINISHED</Text>
              <Text style={styles.dateValue}>{item.finishDate || '--'}</Text>
            </View>
            {calculatedDays !== null && (
              <View style={[styles.dateColumn, styles.daysColumn]}>
                <Text style={styles.daysLabel}>TOTAL TIME</Text>
                <Text style={styles.daysValue}>{calculatedDays} DAYS</Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.statusContainer}>
          {item.status === 'unplayed' && (
            <TouchableOpacity onPress={() => openStatusModal(item, 'playing')} style={[styles.statusBtn, styles.startBtn]}>
              <Text style={[styles.btnText, styles.darkText]}>▶ START GAME</Text>
            </TouchableOpacity>
          )}
          {item.status === 'playing' && (
            <TouchableOpacity onPress={() => openStatusModal(item, 'finished')} style={[styles.statusBtn, styles.finishBtn]}>
              <Text style={[styles.btnText, styles.darkText]}>★ MARK FINISHED</Text>
            </TouchableOpacity>
          )}
          {item.status === 'finished' && (
            <TouchableOpacity onPress={showToast} onLongPress={() => revertFinish(item.id)} delayLongPress={800} style={[styles.statusBtn, styles.completedBtn]}>
              <Text style={styles.btnText}>🏆 FINISHED</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Text style={styles.headerTitle}>GAME <Text style={styles.headerHighlight}>TRACKER</Text></Text>

      <FlatList data={games} keyExtractor={(item) => item.id} renderItem={renderGame} ListFooterComponent={renderFooter} showsVerticalScrollIndicator={false} />

      <TouchableOpacity style={styles.mainAddButton} onPress={openNewGameModal}>
        <Text style={styles.mainAddButtonText}>+ ADD NEW ENTRY</Text>
      </TouchableOpacity>

      {toastVisible && (
        <View style={styles.toastContainer}><Text style={styles.toastText}>Hold button to undo finish</Text></View>
      )}

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeader}>{editingId ? 'EDIT DETAILS' : 'CREATE NEW ENTRY'}</Text>
            <ScrollView style={styles.formScroll} showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>GAME TITLE *</Text>
              <TextInput style={styles.input} placeholderTextColor="#4F5472" value={formData.title} onChangeText={(t) => setFormData({...formData, title: t})} />
              <Text style={styles.label}>STORY FOCUS / CATEGORY *</Text>
              <TextInput style={styles.input} placeholderTextColor="#4F5472" value={formData.focus} onChangeText={(t) => setFormData({...formData, focus: t})} />
              <View style={styles.rowInputs}>
                <View style={{flex: 1, marginRight: 10}}>
                  <Text style={styles.label}>RELEASE YEAR *</Text>
                  <TextInput style={styles.input} placeholder="1950 - 2100" placeholderTextColor="#4F5472" value={formData.year} onChangeText={handleYearChange} keyboardType="numeric" maxLength={4} />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.label}>PLAYTIME (HR) *</Text>
                  <TextInput style={styles.input} placeholder="Max 1000" placeholderTextColor="#4F5472" value={formData.time} onChangeText={handleTimeChange} keyboardType="numeric" />
                </View>
              </View>
              <Text style={styles.label}>START DATE (OPTIONAL)</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" placeholderTextColor="#4F5472" value={formData.startDate} onChangeText={(t) => setFormData({...formData, startDate: formatSmartDate(t)})} keyboardType="numeric" maxLength={10} />
              <Text style={styles.label}>FINISH DATE (OPTIONAL)</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" placeholderTextColor="#4F5472" value={formData.finishDate} onChangeText={(t) => setFormData({...formData, finishDate: formatSmartDate(t)})} keyboardType="numeric" maxLength={10} />
            </ScrollView>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}><Text style={styles.btnText}>CANCEL</Text></TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveGame}><Text style={[styles.btnText, styles.darkText]}>SAVE CHANGES</Text></TouchableOpacity>
            </View>
          </View>
          {renderErrorOverlay()}
        </View>
      </Modal>

      <Modal visible={statusModalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSmallContent}>
            <Text style={styles.modalHeader}>{pendingStatus === 'playing' ? 'CONFIRM START' : 'CONFIRM FINISH'}</Text>
            <Text style={styles.label}>DATE (YYYY-MM-DD)</Text>
            <TextInput style={styles.input} value={dateInput} onChangeText={(t) => setDateInput(formatSmartDate(t))} keyboardType="numeric" maxLength={10} />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setStatusModalVisible(false)}><Text style={styles.btnText}>CANCEL</Text></TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={confirmStatus}><Text style={[styles.btnText, styles.darkText]}>CONFIRM</Text></TouchableOpacity>
            </View>
          </View>
          {renderErrorOverlay()}
        </View>
      </Modal>

      <Modal visible={deleteModalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSmallContent, { borderColor: '#FF1744' }]}>
            <Text style={[styles.modalHeader, { color: '#FF1744' }]}>WARNING</Text>
            <Text style={styles.deleteWarningText}>Are you sure you want to permanently delete "{gameToDelete?.title}"?</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setDeleteModalVisible(false)}><Text style={styles.btnText}>CANCEL</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.saveBtn, { backgroundColor: '#FF1744' }]} onPress={executeDelete}><Text style={styles.btnText}>DELETE</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0E15', paddingTop: 60, paddingHorizontal: 16 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', letterSpacing: 2, marginBottom: 20, textAlign: 'center' },
  headerHighlight: { color: '#00E5FF' },
  gameCard: { backgroundColor: '#151720', padding: 18, borderRadius: 16, marginBottom: 14, borderLeftWidth: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  gameTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', flex: 1, paddingRight: 10 },
  actionGroup: { flexDirection: 'row', gap: 6 },
  iconBtn: { paddingVertical: 6, paddingHorizontal: 8, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  btnMove: { backgroundColor: '#2A2E45' },
  btnEdit: { backgroundColor: '#FFD700' },
  btnDelete: { backgroundColor: '#FF1744' },
  iconText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  iconTextDark: { color: '#000000', fontSize: 10, fontWeight: '800' },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  tag: { backgroundColor: '#1E2132', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  tagText: { color: '#828BB8', fontSize: 11, fontWeight: '700' },
  dateBox: { flexDirection: 'row', backgroundColor: '#0D0E15', borderRadius: 8, padding: 12, marginBottom: 16, justifyContent: 'space-between' },
  dateColumn: { flex: 1 },
  daysColumn: { alignItems: 'flex-end' },
  dateLabel: { color: '#4F5472', fontSize: 10, fontWeight: '800', marginBottom: 4 },
  dateValue: { color: '#C0CAF5', fontSize: 12, fontWeight: '700' },
  daysLabel: { color: '#B000FF', fontSize: 10, fontWeight: '900', marginBottom: 4 },
  daysValue: { color: '#B000FF', fontSize: 14, fontWeight: '900' },
  statusContainer: { marginTop: 4 },
  statusBtn: { paddingVertical: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  startBtn: { backgroundColor: '#00E5FF' },
  finishBtn: { backgroundColor: '#B000FF' },
  completedBtn: { backgroundColor: '#1E2132', borderWidth: 1, borderColor: '#2A2E45' },
  btnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  darkText: { color: '#0D0E15' },
  mainAddButton: { backgroundColor: '#00E5FF', padding: 18, borderRadius: 14, alignItems: 'center', marginTop: 10, marginBottom: 40, shadowColor: '#00E5FF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 8 },
  mainAddButtonText: { color: '#0D0E15', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  toastContainer: { position: 'absolute', bottom: 120, alignSelf: 'center', backgroundColor: 'rgba(255, 255, 255, 0.15)', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, zIndex: 100 },
  toastText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600', letterSpacing: 0.5 },
  footerContainer: { marginTop: 30, marginBottom: 60, padding: 20, alignItems: 'center', backgroundColor: '#151720', borderRadius: 16 },
  footerTitle: { color: '#FFD700', fontSize: 10, fontWeight: '900', letterSpacing: 3, marginBottom: 15 },
  footerName: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  footerDetail: { color: '#828BB8', fontSize: 12, marginBottom: 4, textAlign: 'center' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(13, 14, 21, 0.95)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#151720', borderRadius: 20, padding: 25, maxHeight: '85%', borderWidth: 1, borderColor: '#2A2E45' },
  modalSmallContent: { backgroundColor: '#151720', borderRadius: 20, padding: 25, borderWidth: 1, borderColor: '#2A2E45' },
  modalHeader: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', letterSpacing: 1, marginBottom: 25, textAlign: 'center' },
  formScroll: { marginBottom: 20 },
  label: { color: '#828BB8', fontSize: 11, fontWeight: '800', marginTop: 15, marginBottom: 8 },
  input: { backgroundColor: '#0D0E15', color: '#FFFFFF', padding: 16, borderRadius: 10, fontSize: 14, borderWidth: 1, borderColor: '#2A2E45' },
  rowInputs: { flexDirection: 'row', justifyContent: 'space-between' },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginTop: 20 },
  cancelBtn: { flex: 1, backgroundColor: '#2A2E45', padding: 16, borderRadius: 10, alignItems: 'center' },
  saveBtn: { flex: 1, backgroundColor: '#00E5FF', padding: 16, borderRadius: 10, alignItems: 'center' },
  deleteWarningText: { color: '#C0CAF5', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 10 },
  errorOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(13, 14, 21, 0.9)', justifyContent: 'center', alignItems: 'center', zIndex: 9999, elevation: 9999 },
  errorBox: { backgroundColor: '#151720', borderWidth: 2, borderColor: '#FF1744', padding: 25, borderRadius: 16, width: '90%', shadowColor: '#FF1744', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 },
  errorHeader: { color: '#FF1744', fontSize: 16, fontWeight: '900', letterSpacing: 2, marginBottom: 15, textAlign: 'center' },
  errorText: { color: '#C0CAF5', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  errorBtn: { backgroundColor: '#FF1744', padding: 15, borderRadius: 10, alignItems: 'center' },
  errorBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
});