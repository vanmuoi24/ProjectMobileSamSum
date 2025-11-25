import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ViewDetailModal from "../screens/ViewDetail";
import { useState } from "react";
import dayjs from "dayjs";

export default function TableWithBhyt({ item, onOpenModal }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  function formatDate(dateString) {
    if (!dateString) return "";
    return dayjs(dateString).format("MM/YYYY");
  }

  return (
    <View style={styles.table}>
      {/* Header */}
      <View style={[styles.row, styles.header]}>
        <View style={[styles.cell, { flex: 1.5 }]}>
          <Text style={styles.headerText}>Từ tháng</Text>
        </View>
        <View style={[styles.cell, { flex: 1 }]}>
          <Text style={styles.headerText}>Đến tháng</Text>
        </View>
        <View style={[styles.cell, { flex: 2.6 }]}>
          <Text style={styles.headerText}>Đơn vị</Text>
        </View>
        <View style={[styles.cell, { flex: 0.8, borderRightWidth: 0 }]}>
          <Text style={styles.headerText}></Text>
        </View>
      </View>

      {/* Body */}
      {item.data.map((dataItem, idx) => (
        <View
          key={idx}
          style={[styles.row, idx % 2 === 0 && { backgroundColor: "#fdfdfd" }]}
        >
          <View style={[styles.cell, { flex: 1.3 }]}>
            <Text style={styles.textCell}>{formatDate(dataItem.tu)}</Text>
          </View>
          <View style={[styles.cell, { flex: 1.2 }]}>
            <Text style={styles.textCell}>{formatDate(dataItem.den)}</Text>
          </View>
          <View style={[styles.cell, { flex: 2.6 }]}>
            <Text style={styles.textCell}>{dataItem.donvi}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.cell,
              { flex: 0.6, alignItems: "center", borderRightWidth: 0 },
            ]}
            onPress={() => {
              setModalVisible(true);
              setSelectedData(dataItem);
            }}
          >
            <Ionicons name="eye-outline" size={18} color="#1976d2" />
          </TouchableOpacity>
        </View>
      ))}

      <ViewDetailModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        data={selectedData}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  table: {
    borderColor: "#3766a1",
    borderLeftWidth: 0.5,

    overflow: "hidden",
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderColor: "#3766a1",
  },
  header: {
    backgroundColor: "#3766a1",
  },

  cell: {
    borderRightWidth: 0.5,
    borderColor: "#3766a1",
    justifyContent: "center", // giữa trên–dưới
    alignItems: "center", // giữa trái–phải
    paddingVertical: 2,
  },
  textCell: {
    textAlign: "center",
    fontSize: 13,
    paddingVertical: 13,
  },
  headerText: {
    color: "#fff",
    alignItems: "center",
    textAlign: "center",
    justifyContent: "center",
    fontSize: 13,
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 9,
    backgroundColor: "#fff",
  },
  tabItem: {
    alignItems: "center",
    paddingHorizontal: 3,
  },
  tabItemActive: {
    // backgroundColor: "#e3f2fd",
  },
  tabText: { color: "#888" },
  tabActive: { color: "#0071CE", fontWeight: "bold" },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
  },
  indicatorActive: {
    backgroundColor: "#0071CE",
    width: 24,
  },
  viewtable: {
    marginTop: 6,
    paddingLeft: 9,
    paddingRight: 9,
    flex: 1,
  },
});
