import React from 'react';
import { Container, NoteForm as NoteFormComponent } from '../Components/index';

function AddNote() {
  return (
    <div className='py-8'>
      <Container>
        <NoteFormComponent /> {/* No need to pass note, defaults will work */}
      </Container>
    </div>
  );
}

export default AddNote;
