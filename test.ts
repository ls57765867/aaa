import 'reflect-metadata'
const REQUIRED_PARAMETERS = 'requiredParameters'

function validate(target: any, propertyKey: string, propertyIndex: number) {
  const existingRequiredParameters: number[] = Reflect.getOwnMetadata(REQUIRED_PARAMETERS, target, propertyKey) || []
  existingRequiredParameters.push(propertyIndex)
  Reflect.defineMetadata(REQUIRED_PARAMETERS, existingRequiredParameters, target, propertyKey)
}

function validateParameters(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value
  descriptor.value = function (...args: any[]) {
    const existingRequiredParameters: number[] = Reflect.getOwnMetadata(REQUIRED_PARAMETERS, target, propertyKey) || []
    for (let index of existingRequiredParameters) {
      if (!args[index]) {
        throw Error('must have arguments at ' + index)
      }
    }
    console.log('already calling')
    return originalMethod.apply(this, args)
  }
}

class User {
  constructor(
    private name?: string,
    private age?: number,
  ) {}

  @validateParameters
  setValue(@validate name?: string, @validate age?: number) {
    this.name = name
    this.age = age
    return 123
  }
}

const user = new User()

const res = user.setValue('zs', 10)
console.log(res, 111)
