 import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useState } from 'react';
import Context from '../Context.jsx';


 
export default function Layout() {
   const [text, setText] = useState([]);
 


  return (
    <Context.Provider value={{ text, setText }}> 
       
    <Tabs>
        <Tabs.Screen
        name="Index"
        options={{
           tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

     <Tabs.Screen
        name="Fav"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
 
    </Tabs>
      </Context.Provider>
  );
}
