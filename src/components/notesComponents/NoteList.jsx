import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Note from '../../pages/Note';
import { Link } from 'react-router-dom';
import useUser from '../../hooks/useUser';
import NotesCarouselItem from './NotesCarouselItem';

// 노트 리스트를 보여주는 함수
export default function NoteList() {
  const [notes, setNotes] = useState([]);

  const user = useUser();
  const writer_id = user.uid;

  useEffect(() => {
    axios.get('http://localhost:8000/note').then((res) => setNotes(res.data));
  }, []);

  // 작성자에 맞게 필터링된 노트 
  // const filteredNote = notes.filter((note) => note.writer_id == writer_id);
    


  return (
    <div>
      <div className="groups-carousel-profile">
        {notes.map((element) => (
            <NotesCarouselItem key={element.id} note={element.id} title={element.title} />
        ))}
      </div>
      {/* <ul>
        <h5>내가 작성한 글</h5>
        {filteredNote.map((element) =>(
          <li key={element.id}>
            <Link to={`/note/${element.id}`}>{element.title}</Link>
          </li>
        ))}
      </ul> */}
      
    </div>
  );
}