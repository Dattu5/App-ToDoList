 import { useContext } from 'react';
import { Button, Text, View } from 'react-native';
import Context from '../Context';
 

const Fav = () => {
   const { text, setText } = useContext(Context);

function removeItem(index) {
  const newArray = text.filter((_, i) => i !== index);
  setText(newArray);
}

  return (
    <View style={{ margin: 8 }}>
      {text.map((item, index) => (
        <View
          key={index}
          style={{
            backgroundColor: 'white',
            marginVertical: 5,
            padding: 8,
            elevation: 5,
            borderRadius: 6,
          }}
        >
          <Text style={{margin:5,marginBottom:10,fontSize:15,fontWeight:'bold'}}>{item}</Text>
          <Button title="Remove" color='red' onPress={() => removeItem(index) } />
        </View>
      ))}
    </View>
  );
};

export default Fav;
