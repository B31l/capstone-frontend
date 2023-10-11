import React from 'react';
import '../../main.css';
import GroupCarouselItem from './GroupsCarouselItem';
import axios from 'axios';
import { useEffect, useState } from 'react';



export default function GroupCarousel() {

  const [groups, setGroups] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/group')
        .then((res) => {
          setGroups(res.data);
        })
        .catch((error) => {
            console.log(error);
        });
}, []);


  return (
    <div className="groups-carousel">
      {groups.map((group) => (
          <GroupCarouselItem key={group.id} group={group} />
      ))}
    </div>
  );
}
