import React, { useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import ChatWindow from './chatwindow';
import ContactsList from './contactsList';

const ChatApp = () => {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: 'Damien',
      avatar: 'DA',
      whatsappid: '85295839587@s.whatsapp.net',
      // lastMessage: 'See you tomorrow!',
      // unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Alex',
      avatar: 'AL',
      whatsappid: '85267486007@s.whatsapp.net',
      // lastMessage: 'The documents are ready',
      // unread: 0,
      online: true
    },
    {
      id: 3,
      name: 'Sam',
      avatar: 'SA',
      whatsappid: '85266003094@s.whatsapp.net',
      // lastMessage: 'Meeting at 3pm',
      // unread: 5,
      online: false
    },
    {
      id: 4,
      name: 'Goofy',
      avatar: 'Go',
      whatsappid: '85268749166@s.whatsapp.net',
      // lastMessage: 'Meeting at 3pm',
      // unread: 5,
      online: false
    },
  ]);

  const [activeContact, setActiveContact] = useState(contacts[0]);

  const handleContactSelect = (contact) => {
    setActiveContact(contact);
    // Mark messages as read
    setContacts(contacts.map(c => 
      c.id === contact.id ? {...c, unread: 0} : c
    ));
  };

  return (
    <Box sx={{ display: 'flex', height: '100%', overflow: 'hidden', border: '1px solid rgba(0, 0, 0, 0.12)'}}>
      <CssBaseline />
      <ContactsList 
        width='15vw'
        contacts={contacts}
        activeContact={activeContact}
        onSelect={handleContactSelect}
      />
      <ChatWindow contact={activeContact} />
    </Box>
  );
};

export default ChatApp;


