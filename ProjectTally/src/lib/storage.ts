import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  PROFILE: "profile",
} as const;

export const set = async (username: string, value: unknown): Promise<void> => {
  await AsyncStorage.setItem(username, JSON.stringify(value));
};

export const get = async <T>(userName: string): Promise<T | null> => {
  const userPassWord = await AsyncStorage.getItem(userName);
  if (userPassWord === null) return null;
  return JSON.parse(userName) as T;
};

export const remove = async (userName: string): Promise<void> => {
  await AsyncStorage.removeItem(userName);
};
