import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  IconButton, 
  List, 
  ListItem, 
  ListItemText, 
  Avatar, 
  Typography,
  Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const Chatbox = () => {
  const [messages, setMessages] = useState([
    { text: 'Hello! How can I help with your IoT system today?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (inputValue.trim() === '') return;
    
    // Add user message
    setMessages(prev => [...prev, { text: inputValue, sender: 'user' }]);
    setInputValue('');
    
    // Simulate bot response (replace with your actual IoT/Nodered logic)
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: `I received: "${inputValue}". This would connect to Node-RED in a real implementation.`, 
        sender: 'bot' 
      }]);
    }, 1000);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Paper elevation={3} sx={{ 
      width: '100%', 
      height: 'calc(100vh - 48px)', 
      display: 'flex', 
      flexDirection: 'column',
      borderRadius: '12px',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <Box sx={{ 
        bgcolor: '#1976d2', 
        color: 'white', 
        p: 2, 
        textAlign: 'center' 
      }}>
        <Typography variant="h6">IoT Assistant</Typography>
      </Box>

      {/* Messages Area */}
      <Box sx={{ 
        flex: 1, 
        overflowY: 'auto', 
        p: 2,
        bgcolor: '#f5f5f5'
      }}>
        <List>
          {messages.map((msg, index) => (
            <ListItem key={index} sx={{ 
              justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              px: 1
            }}>
              {msg.sender === 'bot' && (
                <Avatar sx={{ bgcolor: '#ff5722', mr: 1 }}>B</Avatar>
              )}
              <Paper elevation={1} sx={{ 
                p: 1.5,
                maxWidth: '70%',
                bgcolor: msg.sender === 'user' ? '#e3f2fd' : 'white',
                borderRadius: msg.sender === 'user' 
                  ? '18px 18px 0 18px' 
                  : '18px 18px 18px 0'
              }}>
                <ListItemText 
                  primary={msg.text} 
                  primaryTypographyProps={{ 
                    color: 'text.primary',
                    sx: { wordBreak: 'break-word' }
                  }} 
                />
              </Paper>
            </ListItem>
          ))}
          <div ref={messagesEndRef} />
        </List>
      </Box>

      {/* Input Area */}
      <Box sx={{ 
        p: 2, 
        borderTop: '1px solid #e0e0e0',
        bgcolor: 'white'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            size="small"
            sx={{ mr: 1 }}
          />
          <IconButton 
            color="primary" 
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
};

export default Chatbox;
