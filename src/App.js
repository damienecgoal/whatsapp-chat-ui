import ChatApp from './component/chatApp';
import Sidebar from './component/sidebar';
import {
  Box
} from '@mui/material';


function App() {
  return (
    <Box sx={{ display: 'flex' }}>
      {/* <Sidebar width={260} />  */}
      {/* Custom width */}
      
      {/* Your main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, overflow: 'hidden'}}>
        <ChatApp />
      </Box>
    </Box>
  );
}
export default App;
