import React from 'react';
import ProfileCard from '../components/profileCard';
import alpacino from '../assets/alpacino.png';
import corleone from '../assets/corleone.png';
import apollonia from '../assets/apollonia.png'

function MainPage() {
    return (
    <>
    <ProfileCard
    pfp={corleone}
    name="Don Corleone"
    about="chief of mafia"
    desc1="guns"
    desc2="wines"
    />
    
    <ProfileCard 
    pfp={alpacino}
    name="Al Pacino"
    about="son of Corleone"
    desc1="guns"
    desc2="cigarrettes"
    />

       <ProfileCard 
    pfp={apollonia}
    name="Apollonia"
    about="Al pacino´s wife"
    desc1="cute"
    desc2="pretty"
    />
    </>
    
  );
}

export default MainPage;
