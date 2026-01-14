 import { useContext, useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import Context from '../Context';

   const  App = () => {
const [first, setfirst] = useState([])
      const { text,setText } = useContext(Context);
 
  useEffect(() => {
    async function main() {
      const response = await fetch(
        "https://dogapi.dog/api/v1/facts?number=1"
      );
      const data = await response.json();
      console.log(data);
      setfirst(data.facts)
    }

    main(); 
  }, []);   
  
async function run() {
    const response = await fetch(
        "https://dogapi.dog/api/v1/facts?number=1"
      );
      const data = await response.json();
      console.log(data);
      setfirst(data.facts)

     }

 function  addfav() {
  setText([...text, first[0]]);

 }

     
   return (
    <> 
     <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'white'}} >
       
  <Text  style={styles.text}>Quote generator</Text>

  <View style={styles.main1}>
{first.map((item, index) => (
         <Text key={index} style={{  fontSize:16 , margin:10}}>{item}</Text>
        
       ))}
  </View>

<View style={{ marginBottom: 20,  paddingTop:20 }}>
  <Button title="change quote" onPress={()=>run()} />

 <View style={{ marginBottom: 20,  paddingTop:20 }}>
  <Button title="add to favorite" onPress={()=>addfav()} />
</View>


</View>

  
    </View>

        </>
   )
 }
 
 export default  App 

 const styles=StyleSheet.create({
 
 
main1:{
borderWidth:1,
borderColor:'blue',
width:300,
height:200,
borderRadius:5,
 
 },
text:{
  fontSize:25,
  fontFamily:'serif',
  paddingBottom:20,
    
 }
  
 })