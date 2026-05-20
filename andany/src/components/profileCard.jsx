import React from 'react';
import { useState } from 'react';

function noti(name) {
    alert(`you followed ${name}`)
}

function ProfileCard(props) {
    const [isFollowing, setIsFollowing] = useState(false);

    return(
        <div className="profile-card">

        <img src={props.pfp} alt="photo" />
        <h1>{props.name}</h1>
        <p>{props.about}</p>

        <span>{props.desc1}</span>
        <span>{props.desc2}</span>

        <button 
        className={isFollowing ? "following" : "follow"}
        onClick={() => {
            setIsFollowing(!isFollowing);
            noti(props.name)}}>

                {isFollowing ? "Following" : "Follow"}

        </button>

        </div>
    )
}

export default ProfileCard;