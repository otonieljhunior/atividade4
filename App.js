import React from "react";
import { View, Text, StyleSheet, TextInput, Image, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function App() {
  return (
    <View style={styles.container}>

      <LinearGradient
        colors={["#5A67D8","#5F6EE8"]}
        style={styles.header}
      >

        <View style={styles.topRow}>
          <Text style={styles.time}>07:00</Text>
          <Ionicons name="wifi" size={18} color="white" />
        </View>

        <View style={styles.userRow}>
          <Image
            source={{uri:"https://randomuser.me/api/portraits/men/32.jpg"}}
            style={styles.avatar}
          />

          <View>
            <Text style={styles.welcome}>Welcome</Text>
            <Text style={styles.name}>Dani Martinez</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <TextInput placeholder="Search doctor" style={styles.input}/>
          <Ionicons name="search" size={22} color="#5A67D8"/>
        </View>

      </LinearGradient>


      <ScrollView style={styles.body}>

        <View style={styles.rowTitle}>
          <Text style={styles.title}>Categories</Text>
          <Text style={styles.show}>Show All</Text>
        </View>


        <View style={styles.grid}>

          <TouchableOpacity style={styles.catCard}>
            <FontAwesome5 name="user-md" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Consultation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catCard}>
            <FontAwesome5 name="tooth" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Dentist</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catCard}>
            <MaterialIcons name="favorite" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Cardiologist</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catCard}>
            <FontAwesome5 name="hospital" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Hospital</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catCard}>
            <FontAwesome5 name="ambulance" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Emergency</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catCard}>
            <MaterialIcons name="science" size={26} color="#5A67D8"/>
            <Text style={styles.catText}>Laboratory</Text>
          </TouchableOpacity>

        </View>


        <Text style={styles.title}>Top doctors</Text>

        <TouchableOpacity style={styles.docCard}>

          <Image
            source={{uri:"https://randomuser.me/api/portraits/women/65.jpg"}}
            style={styles.docImg}
          />

          <View>
            <Text style={styles.docName}>dr. Olivia Wilson</Text>
            <Text style={styles.docSpec}>Consultant - Physiotherapy</Text>

            <View style={styles.rating}>
              <Ionicons name="star" size={16} color="#F5B50A"/>
              <Text style={styles.rate}>4.9 (37 Reviews)</Text>
            </View>
          </View>

        </TouchableOpacity>


        <TouchableOpacity style={styles.docCard}>

          <Image
            source={{uri:"https://randomuser.me/api/portraits/men/54.jpg"}}
            style={styles.docImg}
          />

          <View>
            <Text style={styles.docName}>dr. Jonathan Patterson</Text>
            <Text style={styles.docSpec}>Consultant - Internal Medicine</Text>

            <View style={styles.rating}>
              <Ionicons name="star" size={16} color="#F5B50A"/>
              <Text style={styles.rate}>4.9 (37 Reviews)</Text>
            </View>
          </View>

        </TouchableOpacity>

      </ScrollView>


      <View style={styles.navbar}>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={22} color="white"/>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <FontAwesome5 name="stethoscope" size={18} color="white"/>
          <Text style={styles.navText}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="calendar-outline" size={22} color="white"/>
          <Text style={styles.navText}>Appointment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={22} color="white"/>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#EDEFF5"
},

header:{
paddingTop:50,
paddingHorizontal:20,
paddingBottom:25,
borderBottomLeftRadius:20,
borderBottomRightRadius:20
},

topRow:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:15
},

time:{
color:"white",
fontSize:16
},

userRow:{
flexDirection:"row",
alignItems:"center",
marginBottom:20
},

avatar:{
width:55,
height:55,
borderRadius:30,
marginRight:12
},

welcome:{
color:"white",
fontSize:16
},

name:{
color:"white",
fontSize:20,
fontWeight:"bold"
},

searchBox:{
backgroundColor:"white",
borderRadius:10,
flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
paddingHorizontal:15
},

input:{
height:45,
flex:1
},

body:{
padding:20
},

rowTitle:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:15
},

title:{
fontSize:18,
fontWeight:"bold"
},

show:{
color:"#5A67D8"
},

grid:{
flexDirection:"row",
flexWrap:"wrap",
justifyContent:"space-between"
},

catCard:{
width:"30%",
backgroundColor:"white",
borderRadius:12,
padding:15,
alignItems:"center",
marginBottom:15
},

catText:{
marginTop:8,
fontSize:12
},

docCard:{
backgroundColor:"white",
borderRadius:12,
flexDirection:"row",
padding:12,
marginTop:12,
alignItems:"center"
},

docImg:{
width:55,
height:55,
borderRadius:30,
marginRight:10
},

docName:{
fontWeight:"bold"
},

docSpec:{
color:"#777",
fontSize:12
},

rating:{
flexDirection:"row",
alignItems:"center",
marginTop:4
},

rate:{
marginLeft:5,
fontSize:12
},

navbar:{
backgroundColor:"#5A67D8",
flexDirection:"row",
justifyContent:"space-around",
paddingVertical:14
},

navItem:{
alignItems:"center"
},

navText:{
color:"white",
fontSize:12,
marginTop:3
}

});