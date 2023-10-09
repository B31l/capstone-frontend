import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Note from '../../pages/Note';
import { Link } from 'react-router-dom';


// 내 노트 리스트를 보여주는 함수
export default function NoteList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/note').then((res) => setNotes(res.data));
  }, []);


  return (
    <div className="note-list">
      <ul>
        {notes.map((element) => (
          <li key={element.id}>
            <Link to={`/note/${element.id}`}>{element.title}</Link>
            </li>
        ))}
      </ul>
    </div>
  );
}
