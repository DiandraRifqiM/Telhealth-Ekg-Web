const { db } = require("../utils/db");
const { text } = require("express");

const addPatient = async (data) => {
  try {
    const patientRef = db.collection("patientList").doc();
    await patientRef.set({
      dokterId: data.dokterId,
      patientId: data.pasienId,
    });

    console.log("Pasien berhasil ditambah ✅");
  } catch (error) {
    console.log("Fetch error!", error);
  }
};

const getPatienId = async (dokterId) => {
  try {
    const snapshot = await db
      .collection("patientList")
      .where("dokterId", "==", dokterId)
      .get();

    if (snapshot.empty) {
      console.log("Id tidak ada");
    }

    const userList = snapshot.docs.map((doc) => doc.data().patientId);

    return userList;
  } catch (error) {
    console.log("Fetch error!", error);
  }
};

const delPatient = async (dokterId, patientId) => {
  try {
    const snapshot = await db
      .collection("patientList")
      .where("dokterId", "==", dokterId)
      .where("patientId", "==", patientId)
      .get();

    if (snapshot.empty) {
      console.log("Pasien tidak ada di list dokter ini");
    }

    const batch = db.batch();

    snapshot.docs.map((doc) => {
      batch.delete(doc.ref);
    });

    await batch.commit();
    console.log("Pasien berhasil dihapus.");
    return true;
  } catch (error) {
    console.log("Fetch error!", error);
  }
};

module.exports = { addPatient, getPatienId, delPatient };
