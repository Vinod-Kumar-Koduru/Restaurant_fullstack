import React, { useEffect, useState } from 'react';
// Menu management page: fetches items from the API, supports search and availability toggles
import axios from '../api/axios';
import { useDebounce } from '../hooks/useDebounce';
import MenuCard from '../components/MenuCard';
import Loader from '../components/Loader';

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      const url = debouncedSearch ? `/menu/search?q=${debouncedSearch}` : '/menu';
      const res = await axios.get(url);
      console.log('Fetched menu:', res.data);
      setMenu(res.data);
      setLoading(false);
    };
    fetchMenu();
  }, [debouncedSearch]);

  const toggleAvailability = async (id) => {
    const prev = [...menu];

    setMenu((menu) =>
      menu.map((item) => (item._id === id ? { ...item, isAvailable: !item.isAvailable } : item))
    );

    try {
      await axios.patch(`/menu/${id}/availability`);
    } catch {
      setMenu(prev);
      alert('Update failed');
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <h2>Menu Management</h2>

      <input placeholder="Search menu..." onChange={(e) => setSearch(e.target.value)} />

      <div className="grid">
        {menu.map((item) => (
          <MenuCard key={item._id} item={item} onToggle={toggleAvailability} />
        ))}
      </div>
    </>
  );
};

export default Menu;
