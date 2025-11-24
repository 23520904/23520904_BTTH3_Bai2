export interface Note {
  id: number;
  title: string;
  content: string;
}
export interface AppSettings {
  darkMode: boolean;
  fontSize: number;
}
export type RootStackParamList = {
  Main: undefined;
  AddNote: undefined;
  EditNote: { note: Note };
};
