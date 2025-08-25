import { useState } from 'react'
import { Input, Label, FormGroup } from 'reactstrap'
import classnames from 'classnames'

const Note = ({ label, placeholder, id, maxLength, onChange, defaultValue }) => {
  const [value, setValue] = useState(defaultValue || '')

  return (
    <FormGroup>
      <Label>{label}</Label>
      <div className='mb-0'>
        <Input
          type='textarea'
          name='text'
          id={id}
          rows='4'
          value={value}
          placeholder={placeholder}
          onChange={e => { 
            setValue(e.target.value) 
            
            if (onChange) {
              onChange(e)
            }
          }}
        />                                
      </div>
      <span
        className={classnames('textarea-counter-value float-right', {
          'bg-danger': value.length > maxLength
        })}
      >
        {`${value.length}/${maxLength}`}
      </span>
    </FormGroup>
  )
}
export default Note
