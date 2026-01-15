import './App.css'
import Navbar from './components/Navbar'
import Table from './components/Table'
import { fetchData, addData } from './service'
import ModalForm from './components/ModalForm'
import { useState, useEffect } from 'react'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [modalMode, setModalMode] = useState('add')
  const [clients, setClients] = useState([])


  const loadClients = async () => {
    const data = await fetchData();
    if (data) setClients(data);
  };
  
  useEffect(()=>{
    loadClients();
  },[])

  useEffect(()=>{
    console.log("clients are:", clients);
  },[clients])

  const handleOpen = (mode)=>{
    setIsOpen(true);
    setModalMode(mode)
  }

  const handleSubmit = async (data)=>{
    if(modalMode == 'add'){
     const response =  await addData(data);
     if(response.success == true ){
      setIsOpen(false);
      await loadClients();
     }
     else if(response === null){
      console.log("unable to add data")
     }
    }
    else{
      console.log('ready to edit')
    }
  }
  return (

    <>
    <Navbar onOpen = {()=>handleOpen('add')}/>
    <Table onOpen = {()=>handleOpen('edit')} data = {clients}/>
    <ModalForm 
      isOpen = {isOpen} 
      onClose = {()=>{setIsOpen(false)}}
      mode = {modalMode}
      onSubmit = {handleSubmit}
    />
    </>
  )
}

export default App
