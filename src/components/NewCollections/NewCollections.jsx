import React from 'react'
import'./NewCollections.css';
import { Item } from '../Item/Item';
import New_Collection from '../Assets/new_collections';
export const NewCollections = () => {
  return (
    <div className='newcollections'>
        <h1>NEW COLLECTIONS</h1>
        <hr/>
        <div className="new-collections">
            {New_Collection.map((item,i)=>{
                return<Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })}
        </div>

    </div>
  )
}
