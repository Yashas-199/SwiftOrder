import React, { useContext } from 'react'
import './EventDisplay.css'
import EventItem from '../EventItem/EventItem'
import { StoreContext } from '../../Context/StoreContext'

const EventDisplay = ({category}) => {

  const {event_list} = useContext(StoreContext);

  return (
    <div className='event-display' id='event-display'>
      <div className='event-display-list'>
        {event_list.map((item)=>{
          if (category==="All" || category===item.category) {
            return <EventItem key={item._id} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id}/>
          }
        })}
      </div>
    </div>
  )
}

export default EventDisplay
