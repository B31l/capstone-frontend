import React, { useState, useEffect } from 'react';
import axios from 'axios';

// 노트 아이디에 맞는 내용
const readNote = (id) => {
  axios.get(`http://localhost:8000/note/${id}`)
  .then((Response) => {console.log(Response.data)})
  .catch((Error) => {console.log(Error)})
}


// 내 노트 리스트를 보여주는 함수
export default function NoteList() {
  const [note, setNote] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:8000/note').then((res) => setNote(res.data));
  }, []);
  return (
    <div className="note-list">
      <ul>
        {note.map((element) => (
          <div key ={element.id} onClick={() => readNote(element.id)}>{element.content}</div>
        ))}
      </ul>
    </div>
  );
}
