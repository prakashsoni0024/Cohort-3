import type NoteModel  from "../models/notes.model.js";
import noteModel from "../models/notes.model.js";
import type { Note, NoteDocument } from "../types/note.type.js";


class NoteDao {
    
    private noteModel: typeof NoteModel;

    constructor(noteModel: typeof NoteModel) {
        this.noteModel = noteModel;
    } 
    
    async createNote(note: Note): Promise<NoteDocument> {
        const newNote = await this.noteModel.create(note);
        return newNote;
    }

    async getNoteById(noteId: string): Promise<NoteDocument | null> {
        const note = await this.noteModel.findById(noteId);
        return note;
    }

    async listNotes(): Promise<NoteDocument[]> {
        const notes = await this.noteModel.find();
        return notes;
    }

}
const NoteDaoInstance = new NoteDao(noteModel);

export default NoteDaoInstance;