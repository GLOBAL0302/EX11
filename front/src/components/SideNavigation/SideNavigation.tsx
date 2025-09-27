import { Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import { CATEGORIES } from '../../GlobalConstant';
import { useNavigate } from 'react-router-dom';

const SideNavigation = () => {
  const navigate = useNavigate();

  const goToCategory = (value: string) => {
    navigate(`/${value}`);
  };
  return (
    <div className="mr-auto">
      <Toolbar />
      <Divider />
      <List>
        {CATEGORIES.map((text) => (
          <ListItem key={text} disablePadding onClick={() => goToCategory(text)}>
            <ListItemButton>
              <ListItemIcon>
                <CategoryIcon />
              </ListItemIcon>
              <ListItemText className="text-blue-500" primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </div>
  );
};

export default SideNavigation;
