import './App.css'
import {PlusIcon,Cog8ToothIcon, MagnifyingGlassCircleIcon} from '@heroicons/react/24/outline'
function App() {
  return (
      <>
        <header style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <MagnifyingGlassCircleIcon style={{
            width: '16px',
            height: '16px',
            position: 'absolute',
            left: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none'
          }} />
          <input
              placeholder="Suchen..."
              style={{ paddingLeft: '32px', width: '100%' }}
          />
        </div>

        <button><PlusIcon style={{ width: '20px', height: '20px' }} /></button>
        <button><Cog8ToothIcon style={{ width: '20px', height: '20px' }} /></button>
        </header>
        <div>

        </div>
      </>
      )

}

export default App
