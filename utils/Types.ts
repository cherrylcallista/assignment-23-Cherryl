type StudentTypes = {
    id: number,
    name: string,
    email: string,
    address: {
      street: string,
      suite: string,
      city: string,
      zipcode: number,
      geo: {
        lat: number,
        lng: number
      }
    },
    phone: string,
}

export type { StudentTypes }