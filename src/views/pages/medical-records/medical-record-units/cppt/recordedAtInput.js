import { useState } from 'react'
import { Input, Label, FormGroup } from 'reactstrap'
import classnames from 'classnames'

const RecordedAtInput = ({ value, onChange }) => {
    return (
      <FormGroup>
        <Label className='form-label' for="recordedAt">Recorded At</Label>
        <Input
          type="datetime-local"
          name="recordedAt"
          id="recordedAt"
          bsSize="sm"
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      </FormGroup>
    )
}

export default RecordedAtInput
