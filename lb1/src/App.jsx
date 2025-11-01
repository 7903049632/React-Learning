import React from 'react'
import Item from './components/Item'
import ItemDate from './components/ItemDate'
const App = () => {
  return (
    <div>
      <Item name="Nirma" >
        Hello jiii mai hu nikita
      </Item>
<ItemDate day="20" month="june"></ItemDate>

<Item name="surfexcel" ></Item>
<ItemDate day="21" month="july"></ItemDate>

<Item name="Tide" ></Item>
<ItemDate day="20" month="august"></ItemDate>

<Item name="Airel" ></Item>
<ItemDate day="20" month="september"></ItemDate>
    </div>
  )
}

export default App
