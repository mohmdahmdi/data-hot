import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { Appointment } from './entities/appointment.entity';
import { AppointmentsService } from './appointments.service';

@Resolver(() => Appointment)
export class AppointmentResolver {
  constructor(private appointmentService: AppointmentsService) {}

  @Query(() => [Appointment])
  appointments() {
    return this.appointmentService.findAll();
  }

  @Query(() => Appointment)
  appointment(@Args('id', { type: () => ID }) id: string) {
    return this.appointmentService.findOne(id);
  }
}
