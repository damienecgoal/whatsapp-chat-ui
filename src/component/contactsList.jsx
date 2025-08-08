import React from 'react';
import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Badge,
  Divider,
  Typography,
  Box
} from '@mui/material';

const ContactsList = ({ contacts, activeContact, onSelect, width, height }) => {
  return (
    <Box sx={{
      width: {width},
      borderRight: '1px solid #e0e0e0',
      height:  {height},
      overflowY: 'auto'
    }}>
      <Typography variant="h6" sx={{ p: 2 }}>Contacts</Typography>
      <Divider />
      <List>
        {contacts.map((contact) => (
          <React.Fragment key={contact.id}>
            <ListItem 
              button 
              selected={activeContact.id === contact.id}
              onClick={() => onSelect(contact)}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#e3f2fd'
                },
                cursor: 'pointer'
              }}
            >
              <ListItemAvatar>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  variant="dot"
                  color="success"
                  invisible={!contact.online}
                >
                  <Avatar sx={{ bgcolor: getAvatarColor(contact.name) }}>
                    {contact.avatar}
                  </Avatar>
                </Badge>
              </ListItemAvatar>
              <ListItemText
                primary={contact.name}
                secondary={contact.lastMessage}
                secondaryTypographyProps={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              />
              {contact.unread > 0 && (
                <Box sx={{
                  bgcolor: 'primary.main',
                  color: 'white',
                  borderRadius: '50%',
                  width: 24,
                  height: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem'
                }}>
                  {contact.unread}
                </Box>
              )}
            </ListItem>
            <Divider variant="inset" component="li" />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
};

// Helper function for avatar colors
const getAvatarColor = (name) => {
  const colors = [
    '#f44336', '#e91e63', '#9c27b0', '#673ab7', 
    '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4',
    '#009688', '#4caf50', '#8bc34a', '#cddc39',
    '#ff9800', '#ff5722', '#795548', '#607d8b'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export default ContactsList;
