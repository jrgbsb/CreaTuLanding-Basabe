import { firebaseApp } from "../firebase/config";
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  query,
  where,
} from "firebase/firestore";

const db = getFirestore(firebaseApp);
const productsCollection = collection(db, "products");
const ordersCollection = collection(db, "orders");

export async function getProducts() {
  const snap = await getDocs(productsCollection);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getProductsByCategory(categoria) {
  const q = query(productsCollection, where("categoria", "==", categoria));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getProductById(id) {
  const docRef = doc(db, "products", id);
  const snap = await getDoc(docRef);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createOrder(orderData) {
  const docRef = await addDoc(ordersCollection, { ...orderData, createdAt: new Date() });
  return docRef.id;
}
