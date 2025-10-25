import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { colors, typography, spacing } from '../constants/colors';

const SensorInfoModal = ({ visible, sensor, onClose }) => {
  if (!sensor) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text style={styles.icon}>{sensor.icon}</Text>
              <Text style={styles.title}>{sensor.name} Info</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📖 What is it?</Text>
              <Text style={styles.description}>{sensor.description}</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔧 Common Uses</Text>
              {sensor.useCases.map((useCase, index) => (
                <Text key={index} style={styles.listItem}>
                  • {useCase}
                </Text>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📏 Technical Info</Text>
              <View style={styles.techRow}>
                <Text style={styles.techLabel}>Type:</Text>
                <Text style={styles.techValue}>{sensor.technicalInfo.type}</Text>
              </View>
              <View style={styles.techRow}>
                <Text style={styles.techLabel}>Power:</Text>
                <Text style={styles.techValue}>{sensor.technicalInfo.power}</Text>
              </View>
              <View style={styles.techRow}>
                <Text style={styles.techLabel}>Unit:</Text>
                <Text style={styles.techValue}>{sensor.unit}</Text>
              </View>
              {sensor.technicalInfo.range && (
                <View style={styles.techRow}>
                  <Text style={styles.techLabel}>Range:</Text>
                  <Text style={styles.techValue}>{sensor.technicalInfo.range}</Text>
                </View>
              )}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Got it!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    width: '90%',
    maxHeight: '80%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.heading,
    color: colors.text,
  },
  closeButton: {
    padding: spacing.sm,
  },
  closeText: {
    fontSize: 24,
    color: colors.textLight,
    fontWeight: 'bold',
  },
  content: {
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.text,
    lineHeight: 20,
  },
  listItem: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.xs,
    paddingLeft: spacing.sm,
  },
  techRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  techLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  techValue: {
    ...typography.body,
    color: colors.textLight,
  },
  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    margin: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    ...typography.subheading,
    color: colors.card,
    fontWeight: 'bold',
  },
});

export default SensorInfoModal;
