import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Divider,
  TextField,
  IconButton,
  Paper,
  Badge,
  useTheme
} from '@mui/material';
import { Send, ArrowBack } from '@mui/icons-material';

const ChatWindow = ({ contact, onBack }) => {
  const theme = useTheme();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [messageSent, setMessageSent] = useState(0); //count message sent and trigger use effect

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  let isMounted = true; // Move to useEffect scope
  const controller = new AbortController(); // Add AbortController

  const fetchData = async () => {
    // const username = 'your_username';
    // const password = 'your_password';
    // const authHeader = 'Basic ' + btoa(`${username}:${password}`);

    try {
      const response = await fetch(`https://warobot1.ecgoalhongkong.com/api/${process.env.REACT_APP_SESSION}/chats/${contact.whatsappid}/messages?downloadMedia=false&limit=10`, {
        signal: controller.signal, // Connect abort controller
        headers: {
          // 'Authorization': authHeader,
          'x-api-key': '5z3T2H6jgjgvdwKUe05d'
        }
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const result = await response.json();
      if(!isMounted) return;
      const sorted = [...result].sort((a, b) => {
        try {
          return new Date(a.timestamp || 0) - new Date(b.timestamp || 0);
        } catch {
          return 0;
        }
      });

      // console.log('This is new items',newItems);

      if (isMounted) setMessages(sorted);

    } catch (err) {
      if (err.name !== 'AbortError' && isMounted) {
        setError(err);
      }
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  fetchData();
  const intervalId = setInterval(fetchData, 3000);

  return () => {
    isMounted = false;
    controller.abort();
    clearInterval(intervalId);
  };
}, [contact, messageSent]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const handleSend = async() => {
    // if (newMessage.trim() === '') return;
    
    // const newMsg = {
    //   id: messages.length + 1,
    //   body: newMessage,
    //   fromMe: true,
    //   timestamp: Math.floor(Date.now()/1000)
    // };
    
    // setMessages([...messages, newMsg]);
    setNewMessage('');

    try {
      const response = await fetch(`https://warobot1.ecgoalhongkong.com/api/sendText`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': '5z3T2H6jgjgvdwKUe05d'
        },
        body: JSON.stringify({
      "chatId": contact.whatsappid,
      "reply_to": null,
      "text": newMessage,
      "linkPreview": true,
      "linkPreviewHighQuality": false,
      "session": process.env.REACT_APP_SESSION
    })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      setMessageSent(prev => prev + 1);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err);
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: 'calc(100vh - 50px)', 
      flex: 1,
      overflow: 'auto'
    }}>
      {/* Chat header */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        p: 2,
        borderBottom: `1px solid ${theme.palette.divider}`,
        bgcolor: theme.palette.background.paper
      }}>
        {onBack && (
          <IconButton onClick={onBack} sx={{ mr: 1, display: { sm: 'none' } }}>
            <ArrowBack />
          </IconButton>
        )}
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          variant="dot"
          color="success"
          invisible={!contact.online}
        >
          <Avatar sx={{ 
            bgcolor: getAvatarColor(contact.name),
            mr: 2
          }}>
            {contact.avatar}
          </Avatar>
        </Badge>
        <Box>
          <Typography variant="h6">{contact.name}</Typography>
          <Typography variant="caption" color="textSecondary">
            {contact.online ? 'Online' : 'Offline'}
          </Typography>
        </Box>
      </Box>

      {/* Messages area */}
      <Box sx={{
        flex: 1,
        overflowY: 'auto',
        p: 2,
        backgroundImage: 'url(/background3.jpeg)', 
        backgroundSize: 'cotain',
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundAttachment: 'fixed'
      }}>
        {messages.map((message) => (
          <Box
            key={message.id}
            sx={{
              display: 'flex',
              justifyContent: message.fromMe ? 'flex-end' : 'flex-start',
              mb: 2
            }}
          >
            {!message.fromMe  && (
              <Avatar sx={{ 
                bgcolor: getAvatarColor(contact.name),
                mr: 1,
                alignSelf: 'flex-end'
              }}>
                {contact.avatar}
              </Avatar>
            )}
            <Paper
              elevation={1}
              sx={{
                p: 1.5,
                maxWidth: '70%',
                bgcolor: message.fromMe 
                  ? theme.palette.primary.main 
                  : theme.palette.background.paper,
                color: message.fromMe 
                  ? theme.palette.primary.contrastText 
                  : theme.palette.text.primary,
                borderRadius: message.fromMe 
                  ? '18px 18px 4px 18px'
                  : '18px 18px 18px 4px'
              }}
            >
              <Typography style={{ whiteSpace: 'pre-line' }}>{!(message._data?.message?.conversation || message._data?.message?.extendedTextMessage) ?  `This message type is not supported and cannot be displayed. 此訊息類型不支援，無法顯示。` : message.body}</Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  display: 'block', 
                  textAlign: 'right',
                  color: message.fromMe 
                    ? 'rgba(255,255,255,0.7)' 
                    : theme.palette.text.secondary
                }}
              >
                {message.timestamp 
                && new Date(message.timestamp*1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
                timeZone: 'Asia/Hong_Kong'
                })
                }
              </Typography>
            </Paper>
          </Box>
        ))}
      </Box>

      {/* Message input */}
       <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        p: 2,
        bgcolor: theme.palette.background.paper,
        borderTop: `1px solid ${theme.palette.divider}`
      }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          sx={{ 
            mr: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: '24px',
            }
          }}
        />
        <IconButton 
          color="primary" 
          onClick={handleSend}
          disabled={!newMessage.trim()}
          size="large"
          sx={{
            bgcolor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            '&:hover': {
              bgcolor: theme.palette.primary.dark
            },
            '&:disabled': {
              bgcolor: theme.palette.action.disabledBackground
            }
          }}
        >
          <Send />
        </IconButton>
      </Box>
    </Box>
  );
};

// Helper function to generate consistent avatar colors
function getAvatarColor(name) {
  const colors = [
    '#f44336', '#e91e63', '#9c27b0', '#673ab7', 
    '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4',
    '#009688', '#4caf50', '#8bc34a', '#cddc39',
    '#ffc107', '#ff9800', '#ff5722', '#795548'
  ];
  const index = name.charCodeAt(6) % colors.length;
  return colors[index];
}

export default ChatWindow;
