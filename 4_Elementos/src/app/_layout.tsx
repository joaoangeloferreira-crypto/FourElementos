import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
      name = "index"
      options={{
        drawerLabel: "Bem-vindo" ,
        title: "Inicio" ,

        drawerIcon: ({color,size}) => (
          <Ionicons name= "home" size={size} color={color} />
        ),
      }}
      />
      <Drawer.Screen
      name = "Agua"
      options={{
        drawerLabel: "Agua" ,
        title: "agua" ,

        drawerIcon: ({color,size}) => (
          <Ionicons name= "water" size={size} color={color} />
        ),
      }}
      />
      <Drawer.Screen
      name = "Ar"
      options={{
        drawerLabel: "Ar" ,
        title: "Ar" ,

        drawerIcon: ({color,size}) => (
          <Ionicons name= "leaf-outline" size={size} color={color} />
        ),
      }}
      />
      <Drawer.Screen
      name = "Fogo"
      options={{
        drawerLabel: "Fogo" ,
        title: "Fogo" ,

        drawerIcon: ({color,size}) => (
          <Ionicons name= "flame" size={size} color={color} />
        ),
      }}
      />
      <Drawer.Screen
      name = "Terra"
      options={{
        drawerLabel: "Terra" ,
        title: "Terra" ,

        drawerIcon: ({color,size}) => (
          <Ionicons name= "rose" size={size} color={color} />
        ),
      }}
      />
      </Drawer>
  )
}

  