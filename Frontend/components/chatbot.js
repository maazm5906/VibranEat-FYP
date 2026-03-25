import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUp, ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const ChatBot = () => {
  const [messages, setMessages] = useState([]); // Removed type annotations
  const [inputText, setInputText] = useState('');
  const navigation = useNavigation();

  const getResponse = (question) => {
    const lowerQuestion = question.toLowerCase().trim();
    if (
      lowerQuestion.includes('meal plan') ||
      lowerQuestion.includes('diet plan')
    ) {
      return (
        "Here's a basic meal plan:\n" +
        'Breakfast: Oatmeal with fruits\n' +
        'Lunch: Grilled chicken with vegetables\n' +
        'Dinner: Fish with quinoa\n' +
        'Remember to consult with a nutritionist for a personalized plan!'
      );
    }

    if (
      lowerQuestion.includes('calories') ||
      lowerQuestion.includes('daily intake')
    ) {
      return (
        'The average daily caloric needs are:\n' +
        'Adult men: 2500-3000 calories\n' +
        'Adult women: 2000-2400 calories\n' +
        'However, this varies based on age, activity level, and goals.'
      );
    }

    if (
      lowerQuestion.includes('protein') ||
      lowerQuestion.includes('protein intake')
    ) {
      return (
        'Recommended protein intake:\n' +
        '• General recommendation: 0.8g per kg of body weight\n' +
        '• Athletes: 1.2-2.0g per kg of body weight\n' +
        'Good sources: chicken, fish, eggs, legumes, and dairy products.'
      );
    }

    return "I'm not sure about that. Try asking about meal plans, daily calorie intake, or protein requirements!";
  };

  const handleSend = () => {
    if (inputText.trim()) {
      const userMessage = {
        id: Date.now().toString(),
        text: inputText,
        isUser: true,
      };

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputText),
        isUser: false,
      };

      setMessages((prevMessages) => [...prevMessages, userMessage, botMessage]);
      setInputText('');
    }
  };

  useEffect(() => {
    const initialMessage = {
      id: 'initial',
      text:
        "Hello! I'm your nutrition assistant. You can ask me about:\n" +
        '• Meal plans\n' +
        '• Daily calorie intake\n' +
        '• Protein requirements',
      isUser: false,
    };
    setMessages([initialMessage]);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ChatBot</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.isUser ? styles.userMessage : styles.botMessage,
            ]}>
            <Text
              style={[
                styles.messageText,
                item.isUser ? styles.userMessageText : styles.botMessageText,
              ]}>
              {item.text}
            </Text>
          </View>
        )}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          placeholderTextColor="#666"
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={!inputText.trim()}>
          <ArrowUp size={24} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center the title in the middle
    paddingHorizontal: 20,
    paddingVertical: 10,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    position: 'absolute', // Keep it positioned absolutely to allow centering
    left: '45%', // Use '50%' to approximate centering
    //transform: [{ translateX: -50%}], // Adjust alignment properly
  },
  backButton: {
    position: 'absolute',
    left: 20, // Align the back button to the left side
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginVertical: 4,
    marginHorizontal: 12,
  },
  userMessage: {
    backgroundColor: '#4ADE80',
    alignSelf: 'flex-end',
    borderTopRightRadius: 4,
  },
  botMessage: {
    backgroundColor: '#E5E7EB',
    alignSelf: 'flex-start',
    borderTopLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
  },
  userMessageText: {
    color: '#FFF',
  },
  botMessageText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    fontSize: 16,
    color: '#000',
  },
  sendButton: {
    backgroundColor: '#4ADE80',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
  },
});

export default ChatBot;
