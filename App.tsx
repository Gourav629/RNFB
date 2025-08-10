import {Text,TouchableOpacity,StyleSheet,View } from 'react-native';
import VIForegroundService from '@voximplant/react-native-foreground-service';
import { useEffect } from 'react';
import BackgroundService from 'react-native-background-actions';

const sleep = (time) => new Promise((resolve) => setTimeout(() => resolve(), time));

const veryIntensiveTask = async (taskDataArguments) => {
    // Example of an infinite loop task
    const { delay } = taskDataArguments;
    await new Promise( async (resolve) => {
        for (let i = 0; BackgroundService.isRunning(); i++) {
            console.log(i);
            await sleep(delay);
        }
    });
};

const options = {
    taskName: 'Example',
    taskTitle: 'React Native Backgroun Service',
    taskDesc: 'Diaper Status Check',
    taskIcon: {
        name: 'ic_launcher',
        type: 'mipmap',
    },
    color: '#ff00ff',
    linkingURI: 'Diaper://chat/jane', // See Deep Linking for more info
    parameters: {
        delay: 1000,
    },
};



function App() {

  useEffect(() => {
    createChannel()
  }, [])
  

  const createChannel = async()=>{
      const channelConfig = {
    id: 'channelId',
    name: 'Channel name',
    description: 'Channel description',
    enableVibration: false
};
await VIForegroundService.getInstance().createNotificationChannel(channelConfig);

  }

const startForegroundService = async()=> {
    const notificationConfig = {
        channelId: 'channelId',
        id: 3456,
        title: 'RNFB Services',
        text: 'Diaper is WET Change',
        icon: 'ic_icon',
        button: 'Some text',
    };
    try {
        await VIForegroundService.getInstance().startService(notificationConfig);
    } catch (e) {
        console.error(e);
    }
}

const stopForegroundService = async()=>{
  await VIForegroundService.getInstance().stopService();
}


const startBackgroundService = async()=>{
  await BackgroundService.start(veryIntensiveTask, options);
await BackgroundService.updateNotification({taskDesc: 'New ExampleTask description'});
}

const stopBackgroundService = async()=>{
  // iOS will also run everything here in the background until .stop() is called
await BackgroundService.stop();
}

  return (
     <View>
         <TouchableOpacity style={styles.button} onPress={()=>{ startForegroundService();}} >
            <Text style={styles.buttonText}>Start Foreground Services</Text>
          </TouchableOpacity>
         <TouchableOpacity style={styles.button1} onPress={()=>{ stopForegroundService();}}>
            <Text style={styles.buttonText}>Stop Foreground Services</Text>
          </TouchableOpacity>
         <TouchableOpacity style={styles.button} onPress={()=>{startBackgroundService();}} >
            <Text style={styles.buttonText}>Start Background Services</Text>
          </TouchableOpacity>
         <TouchableOpacity style={styles.button1} onPress={()=>{stopBackgroundService();}} >
            <Text style={styles.buttonText}>Stop Background Services</Text>
          </TouchableOpacity>
        </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 5, // Adds shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginTop:50,
  },
  button1: {
    backgroundColor: '#fb1515ff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 5, // Adds shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginTop:50,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    alignSelf:'center',
  },
});

export default App;
