import React from 'react'
import { StepProfile } from './StepProfile'
import { StepSecurity } from './StepSecurity'
import { StepPersonal } from './StepPersonal'
import { StepSucces } from './StepSucces'

type RegisterStepProps = {
  step: FormStep | 3
}

const stepComponents = [StepProfile,  StepSecurity, StepPersonal, StepSucces]

export const RegisterStep = ({}: RegisterStepProps) => {
  return (
    <div>RegisterStep</div>
  )
}
